# Brathna AI Chat Constitution

## Core Principles

### I. Readable and Maintainable Code
Every file and component must be structured, cleanly formatted, and easy to read. Complex logic should be documented with descriptive comments. Meaningful names are preferred over cryptic abbreviations.

### II. Separation of Concerns & Simplicity
We prioritize a simple architecture over unnecessary complexity (YAGNI). Frontend layout, styling, and application logic must remain cleanly decoupled. Shared utility functions should be modular and self-contained.

### III. Automated Testing & Validation
All critical business logic, API requests, and utility helpers must be verified. Input data must be validated at integration boundaries, and user-facing errors must be handled gracefully without exposing server details.

### IV. Security & Secret Management
No credentials, private tokens, or application secrets should ever be committed to git. All configurations must be loaded securely via environment variables (.env files).

### V. Consistent UX & Verification
Maintain a high-quality, premium visual design (glassmorphism, clean layouts, and smooth animations). No implementation should be considered complete unless all user acceptance criteria are verified.

## Technical Constraints
- **Frontend Stack**: Vanilla HTML5, CSS3 variables, and vanilla JavaScript. No external layout frameworks unless explicitly required.
- **Backend Stack**: Node.js and Express.js REST APIs.
- **AI Integration**: OpenAI SDK configured with NVIDIA NIM base URLs.

## Development Workflow
- **Spec-Driven Development (SDD)**: Feature development must follow the sequence: Specify → Clarify → Plan → Tasks → Implement → Validate.
- **Verification Gate**: Manual or automated testing must be run before commits.

## Governance
- This constitution governs all design and code contributions in the repository.
- Amendments to these core principles must be explicitly documented and version-logged.

**Version**: 1.0.0 | **Ratified**: 2026-08-20 | **Last Amended**: 2026-08-20
