# Feature Specification: Clear Chat History

**Feature Branch**: `001-clear-chat-history`

**Created**: 2026-08-20

**Status**: Draft

**Input**: User description: "Implement a clear chat history button that resets the conversation on both frontend and backend."

## User Scenarios & Testing (mandatory)

### User Story 1 - Reset Client Interface (Priority: P1)
As a user, I want to clear all active chat messages from the screen and start a fresh session, so I can ask a different set of questions.

**Why this priority**: Essential UX capability. Users need a simple way to start a new topic of conversation without manually reloading the webpage.

**Independent Test**: Can be fully tested by sending messages, clicking the "Clear Chat" button, and verifying the interface resets to the empty welcome hero screen.

**Acceptance Scenarios**:
1. **Given** a chat container containing user and assistant messages, **When** I click the "Clear Chat" button, **Then** all message bubbles are removed from the screen and the centered "Brathna AI" empty welcome state is re-rendered.

---

### User Story 2 - Clear Server-Side History (Priority: P2)
As a user, I want the backend conversation history to be cleared, so that subsequent messages do not include previous context in the model prompts.

**Why this priority**: Prevents old topic contexts from contaminating new topics and reduces token overhead.

**Independent Test**: Send a prompt "My name is Vin", click the "Clear Chat" button, then send "What is my name?". Verify that the model responds that it doesn't know, confirming context was reset.

**Acceptance Scenarios**:
1. **Given** a conversation history stored in the backend memory, **When** the client sends a reset request, **Then** the server resets the active session conversation array back to its initial system prompt.

---

### Edge Cases
- **Network Failure on Clear**: If the backend reset request fails, the client UI MUST display a clear error message (e.g. "Failed to reset conversation history. Please try again.") and preserve the chat messages on the screen.
- **Empty Chat State**: If the chat history is already empty, the "Clear Chat" button in the header MUST be disabled.

## Clarifications

| Ambiguity Category | Question / Concern | Resolved Decision |
| :--- | :--- | :--- |
| **UX Interactivity** | Should we ask for confirmation before clearing history to prevent accidental deletion? | **Yes**. Clicking the button will prompt a standard browser confirmation dialog (`confirm()`). |
| **UI Placement** | Where in the interface should the button be placed and how should it look? | Placed in the top-right header section as a premium translucent glass icon button utilizing a Lucide "Trash" icon with a hover tooltip. |
| **Animation** | Should the clearing action feature any animation? | The message container will fade out and shrink smoothly, and then the welcome container will fade back in. |
| **State Reset** | Does clearing conversation also reset active input values? | **No**. The text in the input box is preserved, but the send button is updated appropriately. |

## Requirements (mandatory)

### Functional Requirements
- **FR-001**: Backend MUST expose a `POST /api/clear` endpoint.
- **FR-002**: Backend MUST reset the global `conversation` array to its initial state (the system prompt) when `POST /api/clear` is invoked.
- **FR-003**: Frontend MUST place a clearly visible, styled "Clear Chat" button in the header bar.
- **FR-004**: The "Clear Chat" button MUST trigger a confirmation dialog, and if confirmed, make a POST request to `/api/clear`.
- **FR-005**: If the POST request succeeds, the client UI MUST remove all message bubbles and restore the welcome state.
- **FR-006**: If the chat list is empty, the "Clear Chat" button MUST be disabled.

### Key Entities
- **Conversation**: The in-memory array of user and assistant messages on the server.
- **Clear Button**: The interactive header action element in the UI.

## Success Criteria (mandatory)

### Measurable Outcomes
- **SC-001**: Clearing the conversation resets the UI state in under 300ms on a successful response.
- **SC-002**: A subsequent API call to `/api/messages` returns an empty array (excluding the hidden system prompt).

## Assumptions
- We are using the single-user global in-memory array (`conversation`) as defined in the server code.
- No database persistence is required for this starter lab setup.
