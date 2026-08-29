"""Telegram collector skeleton for the Ukraine SITREP MVP.

This module intentionally stores only public-source metadata and text.
Precise live tactical coordinates should be generalized before publication.
"""

import os
from dataclasses import asdict, dataclass
from datetime import timezone

from telethon import TelegramClient, events


API_ID = int(os.environ.get("TELEGRAM_API_ID", "0"))
API_HASH = os.environ.get("TELEGRAM_API_HASH", "")
SESSION = os.environ.get("TELEGRAM_SESSION", "ukraine_sitrep")

CHANNELS = [
    "DeepStateUA",
    "kpszsu",
    "noel_reports",
    "wartranslated",
    "kiber_boroshno",
    "DniproOfficial",
]


@dataclass
class SourcePost:
    source_type: str
    channel: str
    message_id: int
    published_at: str
    text: str
    permalink: str


def normalize_message(event) -> SourcePost:
    chat = event.chat
    username = getattr(chat, "username", None) or str(event.chat_id)
    published_at = event.message.date.astimezone(timezone.utc).isoformat()
    permalink = f"https://t.me/{username}/{event.message.id}" if getattr(chat, "username", None) else ""
    return SourcePost(
        source_type="telegram",
        channel=username,
        message_id=event.message.id,
        published_at=published_at,
        text=(event.raw_text or "").strip(),
        permalink=permalink,
    )


def persist(post: SourcePost) -> None:
    """Replace this with PostgreSQL/Supabase persistence in the next step."""
    print(asdict(post))


async def main() -> None:
    if not API_ID or not API_HASH:
        raise RuntimeError("Set TELEGRAM_API_ID and TELEGRAM_API_HASH first.")

    client = TelegramClient(SESSION, API_ID, API_HASH)

    @client.on(events.NewMessage(chats=CHANNELS))
    async def handler(event):
        post = normalize_message(event)
        if post.text:
            persist(post)

    await client.start()
    print(f"Monitoring {len(CHANNELS)} public Telegram channels...")
    await client.run_until_disconnected()


if __name__ == "__main__":
    import asyncio

    asyncio.run(main())
