<!--
Sync Impact Report:
- Version: 1.0.0 (new constitution)
- New principles: Code Quality First, Testing Standards, UX Consistency, Performance Requirements, Data Integrity
- Added sections: Development Standards, Quality Gates
- Templates requiring updates: ✅ plan-template.md (gates align), ✅ tasks-template.md (TDD enforced), ✅ spec-template.md (requirements structure)
- Follow-up TODOs: None
-->

# HTML Data Dashboard Constitution

## Core Principles

### I. Code Quality First
Code MUST be readable, maintainable, and follow established conventions. Every change requires code review focusing on clarity, naming, and architectural consistency. Technical debt MUST be addressed before feature additions. Zero tolerance for code smells, unused imports, or inconsistent formatting.

Rationale: Quality degrades exponentially without strict enforcement. Dashboard systems require long-term maintainability for data accuracy and user trust.

### II. Testing Standards (NON-NEGOTIABLE)
TDD mandatory: Tests written → User approved → Tests fail → Then implement. Red-Green-Refactor cycle strictly enforced. Minimum 90% code coverage for all business logic. Contract tests required for all API endpoints. Integration tests required for data transformation pipelines.

Rationale: Data dashboards present critical business information. Bugs in data processing or visualization can lead to incorrect business decisions with significant consequences.

### III. UX Consistency
UI components MUST follow established design system. All user interactions require consistent feedback patterns (loading states, error messages, success confirmations). Accessibility standards (WCAG 2.1 AA) are mandatory. Cross-browser compatibility required for all supported platforms.

Rationale: Dashboard users depend on consistent interfaces for rapid data interpretation. Inconsistency degrades user confidence and decision-making speed.

### IV. Performance Requirements
Dashboard rendering MUST complete within 2 seconds for datasets up to 10,000 records. Data queries MUST execute under 500ms at 95th percentile. Memory usage MUST stay below 512MB for client applications. Progressive loading required for large datasets.

Rationale: Dashboard performance directly impacts user productivity. Slow data visualization leads to abandonment and poor business outcomes.

### V. Data Integrity
All data transformations MUST be auditable and reversible. Data validation required at ingestion and presentation layers. Error handling MUST preserve data context and provide actionable error messages. Backup and recovery procedures mandatory for all data operations.

Rationale: Dashboard accuracy is critical for business decisions. Data corruption or loss undermines system trust and business value.

## Development Standards

All code MUST use static type checking (mypy for Python, TypeScript for frontend). Automated linting and formatting enforced in CI/CD pipeline. Security scanning required for all dependencies. Documentation required for all public APIs and complex business logic.

Code reviews MUST verify: functional correctness, performance impact, security considerations, test coverage, and documentation completeness. No direct commits to main branch - all changes via pull requests.

## Quality Gates

Pre-commit hooks MUST enforce: code formatting, type checking, security scanning, and test execution. CI/CD pipeline MUST include: unit tests, integration tests, contract tests, performance benchmarks, and security scans.

Production deployment blocked if: test coverage below 90%, performance benchmarks fail, security vulnerabilities detected, or accessibility standards not met.

## Governance

Constitution supersedes all other development practices. Amendments require documentation of impact assessment, team approval, and migration plan for existing code.

All PRs and reviews MUST verify constitutional compliance. Complexity deviations require explicit justification and architectural decision record. Use CLAUDE.md for Claude Code specific development guidance.

**Version**: 1.0.0 | **Ratified**: 2025-09-28 | **Last Amended**: 2025-09-28