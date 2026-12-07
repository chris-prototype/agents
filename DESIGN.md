# Design Philosophy

## Minimalism First
- Use the simplest, clearest design and smallest codebase that solves the problem—skip speculative features and premature abstractions.

## Vertical-Slice Proof First
- Build the smallest self-contained end-to-end vertical slice that proves the behavior first, then expand.

# General Conventions
Conventions are important for providing consistency.

## Secrets
- Prefer setting platform secrets instead of using .env files.

## Git Commit Messages
 - [Git](https://git-scm.com/docs/SubmittingPatches#describe-changes) recommends imperative mood for commit messages.

# Style

## Python
- Make sure all code passes Ruff.
- Follow [PYTHON.md](./PYTHON.md) for Python-specific style and conventions.

## JavaScript
- Make sure all code passes StandardJS.
- Follow [JAVASCRIPT.md](./JAVASCRIPT.md) for JavaScript-specific style and conventions.
