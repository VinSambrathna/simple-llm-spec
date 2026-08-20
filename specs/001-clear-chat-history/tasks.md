# Tasks: Clear Chat History

**Input**: Design documents from `/specs/001-clear-chat-history/`

**Prerequisites**: plan.md (required), spec.md (required)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallel task
- **[Story]**: Associated user story (US1, US2)

---

## Phase 1: Setup (Shared Infrastructure)
- [ ] T001 Verify project environment is active and file structure matches expectations.

---

## Phase 2: Foundational (Blocking Prerequisites)
- [ ] T002 Verify backend dev server runs and is accessible (npm start/dev) before changing routes.

---

## Phase 3: User Story 1 - Reset Client Interface (Priority: P1) 🎯 MVP
**Goal**: Add the Clear Chat button, its styling, and basic client-side clearing logic.

**Independent Test**: Enter some dummy list elements in the messages list, click the clear button, check that the DOM messages are removed and the empty welcome screen is restored.

### Implementation for User Story 1
- [ ] T003 [US1] Create the HTML button element with id `clear-btn` inside `.header-right` of `public/index.html`.
- [ ] T004 [US1] Add CSS styles for `.header-btn`, `.header-btn:hover`, `.header-btn:disabled`, and its tooltip to the stylesheet block in `public/index.html`.
- [ ] T005 [US1] Implement a click listener on `#clear-btn` in `public/index.html` that triggers `confirm()`, and on confirmation clears `#messages` children and displays the welcome empty state screen.

---

## Phase 4: User Story 2 - Clear Server-Side History (Priority: P2)
**Goal**: Wire the clear action to the backend endpoint to reset the LLM prompt memory context.

**Independent Test**: Prompt the bot with "Remember: my secret code is 9982", clear history, ask "What is my secret code?". Verify the backend doesn't remember it.

### Implementation for User Story 2
- [ ] T006 [US2] Implement the `POST /api/clear` route handler in `server.js` to reset the active `conversation` array to the system prompt.
- [ ] T007 [US2] Modify frontend click listener in `public/index.html` to send a POST request to `/api/clear` and clear UI elements only upon receiving a successful status code. Handle error scenarios.
- [ ] T008 [US2] Add reactive updates to dynamic button status in `public/index.html` so `clear-btn` is enabled/disabled appropriately (disabled when empty).

---

## Phase 5: Polish & Verification
- [ ] T009 Conduct manual acceptance tests against the specification scenarios and log clearing response times.
