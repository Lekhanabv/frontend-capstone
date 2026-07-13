# WORKFLOW

## Overview

This assignment was completed using two different prompting approaches: a vague prompt and a precise prompt. The goal was to compare how the quality of AI-generated code changes when the prompt contains detailed requirements, file references, constraints, and validation instructions.

## Branch Comparison

The vague prompt produced a working implementation but required significant manual review. Some requirements were incomplete, and additional effort was needed to verify validation logic and component behavior.

The precise prompt produced a much better implementation because it included project context, existing file references, expected behavior, validation requirements, and verification steps. The generated code matched the project structure more closely and required fewer manual corrections.

## Correctness

The settings form correctly supports display name, email, bio, notification preferences, and theme selection. Form validation was implemented using React Hook Form and Zod. Required fields, email validation, and bio validation behaved as expected.

## Accessibility

The form uses proper labels for inputs and provides validation messages to improve usability. Interactive controls such as switches and buttons are accessible and easy to understand.

## Edge Cases

Different input cases were considered, including empty required fields, invalid email addresses, and invalid form states. The Save button remains disabled until the form is modified and valid, preventing invalid submissions.

## Review Effort

The vague prompt required more manual inspection and corrections. The precise prompt significantly reduced review effort because it generated code that followed the existing project structure and requirements more accurately.

## Conclusion

This exercise demonstrated that precise prompts produce higher-quality AI-generated code. Providing project context, constraints, expected behavior, and verification steps leads to more reliable implementations and reduces debugging time.