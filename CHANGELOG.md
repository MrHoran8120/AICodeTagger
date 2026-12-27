# Changelog

## 1.1.0

- Ctrl+Alt+T (Cmd+Option+T on a Mac) tags the selected code.
- Wrappers now follow the AI policy: `AI-ASSISTED START | ID: AI-2027-001`. Tags made with 1.0.0 still work.
- `ai-log.csv` has `commit_hash` and `notes` columns, and keeps any columns you add yourself.
- Asks for your student code instead of your name (`aiTagger.studentCode` replaces `aiTagger.studentName`).
- New command: Log Explanation-Only AI Use.

## 1.0.0

- Initial release: Tag AI Code, Edit AI Tag, Remove AI Tag, Validate AI Tags commands.
- `ai-log.csv` register with auto-incrementing tags starting at `AI-1001`.
- Tagged-block highlighting in the editor.
- `aiTagger.studentName` / `aiTagger.defaultEngine` workspace settings.
