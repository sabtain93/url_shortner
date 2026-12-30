# URL Shortener

Turns long web addresses into short ones, and counts how often each short one is used.

## Language

**Link**:
A permanent, unchangeable pairing of one **Code** with one **Original URL**. Shortening the same **Original URL** twice makes two separate **Links**.
_Avoid_: Short link record, mapping, entry

**Code**:
The random, generated string that uniquely identifies a **Link**.
_Avoid_: Slug, alias, key, ID

**Original URL**:
The absolute `http` or `https` address a **Link** sends visitors to.
_Avoid_: Target, destination, long URL

**Short URL**:
The full address a visitor opens to follow a **Link**, ending in its **Code**.
_Avoid_: Short link, tiny URL

**Click**:
One visit to a **Short URL** that results in a redirect. Repeat visits and bots each count; a check that only asks for headers does not.
_Avoid_: Hit, view, visit

**Owner**:
The name given for whoever a **Link** belongs to, supplied when the **Link** is created. It is taken on trust, not verified.
_Avoid_: User, account, creator
