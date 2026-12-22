// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/// @title GreetingCards
/// @notice Christmas and New Year cards with optional USDC gifts and direct sender tips.
/// @dev Messages are public onchain; never include private or sensitive information.
///      Amounts use the token's smallest units (6 decimals for USDC). The supplied
///      token must be standard, non-rebasing USDC without transfer fees.
///      There is no owner, admin, upgrade mechanism, or protocol fee.
contract GreetingCards is ReentrancyGuard {
    using SafeERC20 for IERC20;

    struct Card {
        address sender;
        address recipient;
        uint64 createdAt;
        uint8 theme;
        bool claimed;
        bool refunded;
        uint128 giftAmount;
        uint128 tipsTotal;
        string message;
    }

    error ZeroAddress();
    error SelfRecipient();
    error InvalidTheme();
    error EmptyMessage();
    error MessageTooLong();
    error CardNotFound();
    error NotRecipient();
    error NotSender();
    error NoGift();
    error GiftAlreadyClaimed();
    error GiftAlreadyRefunded();
    error GiftNotExpired();
    error ZeroAmount();

    event CardSent(
        uint256 indexed id,
        address indexed sender,
        address indexed recipient,
        uint8 theme,
        uint128 giftAmount,
        string message
    );
    event GiftClaimed(uint256 indexed id, address indexed recipient, uint128 amount);
    event GiftRefunded(uint256 indexed id, address indexed sender, uint128 amount);
    event Tipped(
        uint256 indexed id,
        address indexed tipper,
        address indexed sender,
        uint128 amount
    );

    uint256 public constant MAX_MESSAGE_BYTES = 280;
    uint8 public constant MAX_THEME = 11;
    uint256 public constant GIFT_EXPIRY = 30 days;

    /// @notice The USDC token configured at construction, never changed thereafter.
    IERC20 public immutable usdc;
    uint256 public nextCardId = 1;

    mapping(uint256 => Card) private cards;
    mapping(address => uint256[]) private sentIds;
    mapping(address => uint256[]) private receivedIds;

    /// @param usdc_ The chain's USDC ERC-20 contract; must not be the zero address.
    constructor(IERC20 usdc_) {
        if (address(usdc_) == address(0)) revert ZeroAddress();
        usdc = usdc_;
    }

    /// @notice Send a public greeting, optionally escrowing a gift for its recipient.
    /// @dev Gift senders must first approve this contract to spend their USDC.
    /// @param recipient The friend receiving the card; cannot be zero or the sender.
    /// @param theme The theme identifier, from 0 through 11 inclusive.
    /// @param message Public onchain message, from 1 through 280 bytes inclusive.
    /// @param giftAmount Gift in USDC base units; zero sends a card without a gift.
    /// @return id The newly assigned card identifier.
    function sendCard(
        address recipient,
        uint8 theme,
        string calldata message,
        uint128 giftAmount
    ) external nonReentrant returns (uint256 id) {
        if (recipient == address(0)) revert ZeroAddress();
        if (recipient == msg.sender) revert SelfRecipient();
        if (theme > MAX_THEME) revert InvalidTheme();
        uint256 messageLength = bytes(message).length;
        if (messageLength == 0) revert EmptyMessage();
        if (messageLength > MAX_MESSAGE_BYTES) revert MessageTooLong();

        if (giftAmount > 0) {
            usdc.safeTransferFrom(msg.sender, address(this), giftAmount);
        }

        id = nextCardId++;
        cards[id] = Card({
            sender: msg.sender,
            recipient: recipient,
            createdAt: uint64(block.timestamp),
            theme: theme,
            claimed: false,
            refunded: false,
            giftAmount: giftAmount,
            tipsTotal: 0,
            message: message
        });
        sentIds[msg.sender].push(id);
        receivedIds[recipient].push(id);

        emit CardSent(id, msg.sender, recipient, theme, giftAmount, message);
    }

    /// @notice Claim your gift, including after expiry if the sender has not refunded it.
    /// @param id The card identifier.
    function claimGift(uint256 id) external nonReentrant {
        Card storage card = _existingCard(id);
        if (msg.sender != card.recipient) revert NotRecipient();
        if (card.giftAmount == 0) revert NoGift();
        if (card.claimed) revert GiftAlreadyClaimed();
        if (card.refunded) revert GiftAlreadyRefunded();

        uint128 amount = card.giftAmount;
        card.claimed = true;
        usdc.safeTransfer(card.recipient, amount);

        emit GiftClaimed(id, card.recipient, amount);
    }

    /// @notice Recover your unclaimed gift once 30 days have elapsed since sending.
    /// @dev Expiry permits a refund; it does not automatically revoke the recipient's claim.
    /// @param id The card identifier.
    function refundGift(uint256 id) external nonReentrant {
        Card storage card = _existingCard(id);
        if (msg.sender != card.sender) revert NotSender();
        if (card.giftAmount == 0) revert NoGift();
        if (card.claimed) revert GiftAlreadyClaimed();
        if (card.refunded) revert GiftAlreadyRefunded();
        if (block.timestamp < uint256(card.createdAt) + GIFT_EXPIRY) {
            revert GiftNotExpired();
        }

        uint128 amount = card.giftAmount;
        card.refunded = true;
        usdc.safeTransfer(card.sender, amount);

        emit GiftRefunded(id, card.sender, amount);
    }

    /// @notice Tip a card's sender directly in USDC; anyone may tip an existing card.
    /// @dev Approve this contract first. Tips never enter this contract's custody.
    ///      A tipsTotal overflow reverts the entire transaction, including the transfer.
    /// @param id The card identifier.
    /// @param amount A nonzero tip in USDC base units.
    function tipSender(uint256 id, uint128 amount) external nonReentrant {
        Card storage card = _existingCard(id);
        if (amount == 0) revert ZeroAmount();

        usdc.safeTransferFrom(msg.sender, card.sender, amount);
        card.tipsTotal += amount;

        emit Tipped(id, msg.sender, card.sender, amount);
    }

    /// @notice Return the complete public card, reverting if it does not exist.
    function getCard(uint256 id) external view returns (Card memory) {
        return _existingCard(id);
    }

    /// @notice Return all card identifiers sent by an address, in creation order.
    function getSentIds(address sender) external view returns (uint256[] memory) {
        return sentIds[sender];
    }

    /// @notice Return all card identifiers received by an address, in creation order.
    function getReceivedIds(address recipient) external view returns (uint256[] memory) {
        return receivedIds[recipient];
    }

    function _existingCard(uint256 id) private view returns (Card storage card) {
        card = cards[id];
        if (card.sender == address(0)) revert CardNotFound();
    }
}
