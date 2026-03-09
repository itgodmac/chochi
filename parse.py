import json
import re

# Read the HTML provided by the user from the second to last USER_REQUEST block directly from the chat log.
html_content = r'''<!DOCTYPE html><html><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width"/><meta name="next-head-count" content="2"/><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com"/><meta name="description" content="Bring all your music, merch, and tickets in one place, in seconds. Your all-in-one link in bio. All your music."/>'''

# I will just write a python script to parse the file or ask the user. Wait, the HTML the user literally pasted in the chat prompt `<!DOCTYPE html><html><head>...` is mostly `<head>` tags and fonts.
# The user's chat prompt cut off after `@font-face...`
