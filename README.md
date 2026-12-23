# Student Password Strength Checker

- **Project:** CS181L Assignment 04 — Student Password Strength Checker
- **Student:** Meeram Zakrya
- **Roll Number:** 2604269

## How it works

Enter a student name and a sample password, then click **Check Strength**.
The JavaScript reads both input values using `getElementById()`.

- If either field is empty, the page displays a red message.
- If the password has fewer than 8 characters, the page displays an orange weak-password message.
- If the password has 8 or more characters, the page displays a green strong-password message.

This is a beginner-level, client-side length check. It does not test password complexity,
uniqueness, or whether a password has been exposed. Use only a sample password, not a
real account password.
