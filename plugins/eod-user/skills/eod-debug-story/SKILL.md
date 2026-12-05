---
name: eod-debug-story
description: Find out why an Echo of Dreams story or character behaves wrong — forgets something, contradicts itself, ignores the lorebook, gets a tracker wrong, runs out of context, or writes off-voice. Use when the user says "my character forgot X", "why did it say that", "the story lost track", "my tracker is wrong", "what does the AI actually see", or "is my context full".
---

# Debug a story on Echo of Dreams

Connection: `eod-user-beta-stories` (or `eod-user-beta`). These tools only read; nothing is sent or changed.

1. **Find the story.** `list_my_chats` for its uuid.
2. **Read the play itself.** `get_chat_messages` around the moment the user means (it pages: `before_message_id` to go
   back). The transcript beats theorizing from config.
3. **What the AI saw.**
   - `get_context_report`: what each part (character, lorebook, trackers, summaries, journal, memories, history) took
     of the window, and what was trimmed.
   - `preview_prompt_assembly`: the prompt the next turn would send.
   - `get_story_memory`: summaries and memories the model will see — for "does it remember X".
   - `get_turn_details` for one past turn's facts.
4. **Lore.** `get_recent_activations` (what fired, per turn) and `simulate_lorebook_activation` (what would fire).
5. **Trackers.** `get_tracker_trajectory` before guessing; `dry_run_tracker_eval` to see what the tracker pass would
   write.
6. **Model.** `get_model_facts` for the model's window and limits; `get_conversation_setup` / `get_story_settings`
   for the story's settings.
7. **Answer** with the cause you found and the change that fixes it (a setting, a lorebook keyword, a pinned fact),
   quoting the story only as much as the point needs. It's the user's most personal writing.
