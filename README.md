# Haven 

HAVEN — Website Product & Development Specification

1. Product Name

Haven

Tagline

Find spaces that fit you.

Product category

Accessibility, sensory-friendly place discovery, and community-powered accessibility information.

2. Product Overview

Haven is a web platform that helps people discover public places based on their individual accessibility and sensory preferences.

Traditional platforms such as Google Maps and review websites primarily focus on ratings, price, popularity, food quality, and general reviews. They usually do not provide enough information about how a place actually feels or functions for someone with specific accessibility or sensory needs.

Haven solves this by creating an Accessibility Profile for each location.

Instead of simply saying:

⭐ 4.5/5

Haven provides information such as:

🔊 Noise level

💡 Lighting

👥 Crowding

🪑 Seating availability

🚪 Entrance accessibility

🚻 Restroom accessibility

🧭 Ease of navigation

📶 Availability of quiet areas

🕐 How conditions change throughout the day

The platform combines:

Community observations

Place information

User accessibility preferences

AI-powered recommendations

The goal is not to declare whether a location is universally "accessible."

Instead, Haven helps individuals answer:

"Is this place likely to work for MY needs?"

3. Core Problem

Accessibility is often treated as a simple yes/no question.

A place may technically have an accessible entrance but still be difficult or uncomfortable for someone because of:

excessive noise

crowds

bright or harsh lighting

limited seating

confusing layouts

lack of quiet spaces

inaccessible restrooms

difficult navigation

Accessibility is personal.

Different people have different needs.

Therefore, Haven should not create one universal accessibility score and claim that a place is accessible or inaccessible.

Instead, it should provide transparent information and personalized recommendations.

4. Target Users

Haven is designed for:

Primary users

People who want to understand the accessibility and sensory characteristics of public spaces before visiting.

This can include people who:

prefer quieter environments

are sensitive to noise

prefer lower lighting

need step-free entrances

need accessible seating

need accessible restrooms

want to avoid crowded places

need predictable environments

simply prefer certain environmental conditions

Secondary users

People who want to contribute accessibility observations about places they visit.

Example locations

Haven should work for:

Cafés

Restaurants

Libraries

Study spaces

Shopping malls

Parks

Museums

Colleges

Public buildings

Community centers

Coworking spaces

5. Core User Journey

A typical user journey should look like this:

User opens Haven.

User sees a simple explanation of the platform.

User searches for a place or chooses a category.

User sets accessibility/sensory preferences.

Haven displays matching locations.

User opens a location.

User sees its Accessibility Profile.

User can view community observations.

User can see how conditions vary by time.

User can submit their own observation after visiting.

AI can recommend the best location based on the user's needs.

6. Homepage

Create a modern, welcoming homepage.

The design should feel:

calm

inclusive

trustworthy

modern

accessible

human

not overly corporate

Avoid an overly flashy "AI startup" appearance.

Hero section

Display:

HAVEN

Find spaces that fit you.

Supporting text:

Discover cafés, libraries, restaurants, parks, and public spaces based on the things that matter to you — from noise and lighting to crowd levels and physical accessibility.

Primary button:

Explore Places

Secondary button:

How Haven Works

7. Homepage Search

Include a large search component:

Where do you want to go?

Placeholder:

Search cafés, libraries, restaurants, parks...

Allow the user to enter a location or place type.

Example:

Quiet cafés near Bangalore

The search interface should feel similar to a modern map/search product.

8. Accessibility Preferences

Create a preference selection interface.

Users should be able to select what matters to them.

Categories:

🔊 Noise

Options:

Very quiet

Quiet

Moderate

Doesn't matter

💡 Lighting

Options:

Low lighting

Moderate lighting

Bright

Doesn't matter

👥 Crowding

Options:

Very low

Low

Moderate

High

Doesn't matter

🚪 Entrance

Options:

Step-free required

Prefer step-free

Doesn't matter

🪑 Seating

Options:

Seating required

Prefer abundant seating

Doesn't matter

🚻 Restroom

Options:

Accessible restroom required

Prefer accessible restroom

Doesn't matter

🧭 Navigation

Options:

Easy-to-navigate spaces preferred

Doesn't matter

Users should be able to mark certain preferences as:

High Priority

This is important because two users may want completely different environments.

9. Place Discovery Page

Create a results page with two main sections:

Left side

Place cards.

Right side

Interactive map.

Each place card should show:

Place name

Category

Approximate location

Overall user rating

Accessibility indicators

Number of observations

Last observation date

Personalized match percentage

Example:

Central Library

📚 Library

92% match for your preferences

🔊 Noise: 🟢 Low

💡 Lighting: 🟡 Moderate

👥 Crowding: 🟢 Low

🚪 Entrance: 🟢 Step-free

🪑 Seating: 🟢 High

🚻 Restroom: 🟢 Accessible

37 community observations

Button:

View Accessibility Profile

10. Personalized Matching

Do not treat the accessibility profile as a universal score.

Instead, calculate a personalized match score based on the user's selected preferences.

Example:

User preferences:

Noise = High priority

Crowding = High priority

Lighting = Medium priority

Entrance = Low priority

Place A:

Very quiet

Low crowding

Bright lighting

Step-free

This place should receive a high personalized match score.

Another user with different priorities may receive a different score for the same location.

The interface should explain why a place received its score.

Example:

92% match

✓ Very quiet during your preferred time
✓ Low average crowding
✓ Step-free entrance
⚠️ Lighting may be brighter than your preference

Do not make the match score look like a medical or official accessibility certification.

11. Accessibility Profile Page

Each location should have a detailed profile.

Example:

Central Library

📚 Library

📍 Bangalore

Accessibility Profile

🔊 Noise

Low

Community observations suggest the library is generally quiet.

💡 Lighting

Moderate

Mostly artificial indoor lighting.

👥 Crowding

Low

Usually quieter outside peak hours.

🚪 Entrance

Step-free

Community observations indicate a step-free main entrance.

🪑 Seating

High

Large number of study seats.

🚻 Restroom

Accessible

Based on community reports.

12. Time-Based Conditions

This should be one of Haven's strongest features.

Conditions can change throughout the day.

Display a visual chart:

Noise throughout the day

Morning      🟢 Low
Noon         🟡 Moderate
Afternoon    🟢 Low
Evening      🔴 High
Night        🟡 Moderate


Similarly support:

Crowding

Lighting, where relevant

Seating availability

The goal is to help users answer:

"When should I go?"

rather than simply:

"Is this place accessible?"

13. Community Observations

Haven should be community-powered.

Users can submit observations about places.

Create a button:

Share Your Experience

The form should contain:

Location

Automatically associated with the current place.

Date

Date of visit.

Approximate time

Morning / Afternoon / Evening / Night.

Noise

Very quiet

Quiet

Moderate

Loud

Very loud

Lighting

Very low

Low

Moderate

Bright

Very bright

Crowding

Empty

Low

Moderate

Crowded

Very crowded

Seating

None

Limited

Moderate

Plenty

Entrance

Step-free

Some steps

Stairs only

Unknown

Restroom

Accessible

Not accessible

Unknown

Optional comment

Allow the user to add a short description.

Example:

"Very quiet around 10 AM but became crowded after 5 PM."

14. Observation Transparency

Do not present community observations as absolute facts.

Display:

Based on 37 community observations

and:

Last observed 2 days ago

Use labels such as:

Community reported

Frequently observed

Limited observations

Information may be outdated

This builds trust.

15. AI Assistant

Haven should include an AI-powered accessibility discovery assistant.

The AI should not diagnose users or make medical decisions.

Its role is to help users translate natural-language needs into place preferences.

Example user message:

"I want somewhere quiet where I can study for three hours. I don't like bright lights and I need step-free access."

AI converts this into:

Your preferences:

🔊 Noise: Very important
💡 Lighting: Low
👥 Crowding: Low
🚪 Step-free entrance: Required
🪑 Long-term seating: Important


Then it recommends locations from Haven's database.

16. AI Recommendation Response

Example:

Recommended for you

Central Library

94% match

Why:

Very low average noise

Low crowding during your selected time

Step-free entrance

Plenty of seating

Moderate lighting

Potential issue:

Lighting may be slightly brighter than your preferred level.

This transparency is important.

The AI should explain both positive and negative factors.

17. Map

Include an interactive map.

Locations should appear as markers.

Use subtle visual indicators based on the user's preferences.

For example:

🟢 Strong match

🟡 Partial match

🔴 Low match

The map should support:

Search

Zoom

Place selection

Category filters

Accessibility filters

If a real map API is not configured initially, create a realistic placeholder map interface and structure the code so a real map provider can be integrated later.

18. Filters

Allow users to filter results by:

Environment

Quiet

Low crowding

Low lighting

High seating availability

Physical accessibility

Step-free entrance

Accessible restroom

Elevator

Accessible seating

Place type

Café

Library

Restaurant

Park

Museum

Study space

Shopping center

Public building

Reliability

Many observations

Recently observed

Community verified

19. User Accounts

For the MVP, users can optionally create an account.

Account features:

Saved places

Accessibility preferences

Submitted observations

Favorite places

Personal discovery history

Do not collect unnecessary sensitive personal information.

The platform should allow users to use the core discovery features without requiring them to provide sensitive information.

20. Contribution / Community Page

Create a page called:

Contribute

Explain:

Haven becomes more useful when people share what they experience.

Show:

Number of observations

Number of places covered

Number of contributors

Recently added observations

Users can contribute observations after visiting places.

21. Trust & Data Quality

Because accessibility information can affect real decisions, data quality is important.

Each observation should include:

Date

Approximate time

Observation category

Optional comment

Places with more recent and consistent observations should have higher confidence.

Example:

Information confidence

🟢 High

Based on 43 recent observations

or:

🟡 Moderate

Based on 8 observations

or:

🔴 Limited

Only 2 observations available

Do not claim that community data is professionally certified.

22. Accessibility of Haven Itself

Haven is an accessibility-focused website, so the website itself must demonstrate good accessibility.

Use:

High contrast

Clear typography

Large readable text

Keyboard navigation

Visible focus states

Descriptive labels

Alt text

Accessible buttons

Avoid relying solely on color

Responsive design

Clear error messages

Simple language

Do not rely only on red/yellow/green colors to communicate information.

For example:

🟢 Low noise

rather than simply showing a green dot.

23. Visual Design

Use a calm, modern visual identity.

Design direction

Think:

Google Maps + modern accessibility platform + calm wellness interface

Avoid:

Excessive gradients

Neon colors

Overly futuristic AI visuals

Cluttered dashboards

Excessive animations

Use:

Rounded cards

Clean spacing

Soft shadows

Clear icons

Subtle animations

Lots of whitespace

Accessible contrast

24. Color Direction

Primary visual identity should feel calm and welcoming.

Suggested palette:

Deep navy / dark blue for primary text

Soft teal or blue-green for accents

Warm off-white backgrounds

Light neutral cards

Green/yellow/red only for status indicators

Do not use color alone to indicate accessibility status.

25. Main Navigation

Desktop navigation:

Haven

Explore

Map

Contribute

About

Right side:

Saved

Profile

Primary button:

Find a Place

Mobile navigation:

Explore

Map

Contribute

Profile

26. Suggested Pages

Build these pages:

/

Homepage

/explore

Place discovery

/map

Interactive map

/place/:id

Detailed accessibility profile

/preferences

Personal accessibility preferences

/contribute

Submit an observation

/saved

Saved places

/profile

User profile

/about

Explain Haven's mission and methodology

27. Database Structure

Use a relational database.

Suggested tables:

Users

id

name

email

created_at

Preferences

user_id

noise_priority

lighting_priority

crowd_priority

entrance_priority

seating_priority

restroom_priority

Places

id

name

category

address

latitude

longitude

description

Observations

id

place_id

user_id

date

approximate_time

noise_level

lighting_level

crowd_level

seating_level

entrance_accessibility

restroom_accessibility

comment

SavedPlaces

user_id

place_id

28. Technology

Build the initial MVP using technologies that allow rapid development.

Preferred stack:

Frontend

React / modern responsive web frontend if supported by Lovable.

Backend

Supabase or another simple backend/database service if supported.

Database

PostgreSQL through Supabase.

AI

Use an LLM API for:

Natural-language preference extraction

Personalized recommendations

Accessibility information summarization

Maps

Use a suitable map provider such as Mapbox, Google Maps, or OpenStreetMap-based tooling depending on available API keys and implementation simplicity.

The application should be structured so API keys are stored securely in environment variables and never exposed in frontend source code.

29. MVP Priority

The first working version should prioritize:

MUST HAVE

Homepage

Place search

Accessibility profiles

Accessibility filters

Personal preferences

Personalized place matching

Community observations

Place detail page

Basic map

AI natural-language recommendation

SHOULD HAVE

Saved places

Time-based accessibility conditions

Confidence indicators

User profiles

Contribution statistics

NICE TO HAVE

Notifications

Advanced map filtering

Multi-language support

Gamification

Accessibility trend analytics

Do not sacrifice the core product to implement the nice-to-have features.

30. Important Product Principle

Haven should NEVER claim:

"This location is accessible."

Instead, say:

"Based on community observations, this location may suit your preferences."

Accessibility is personal and context-dependent.

Haven is an information and discovery platform, not an accessibility certification authority or medical service.

31. Example Complete User Scenario

A user opens Haven.

They type:

"I want a quiet place to study near me."

Haven asks:

What matters most?

User selects:

Quiet

Low crowding

Good seating

Step-free entrance

Haven displays:

1. Central Library

94% match

🔊 Very quiet
👥 Low crowding
🪑 Plenty of seating
🚪 Step-free

Best time:

10 AM – 2 PM

2. Green Bean Café

81% match

🔊 Quiet
👥 Moderate crowd
🪑 Limited seating
🚪 Step-free

Best time:

8 AM – 11 AM

3. Community Study Hall

76% match

🔊 Moderate
👥 Low crowd
🪑 Plenty of seating
🚪 Step-free

Best time:

2 PM – 5 PM

The user selects Central Library.

They see:

Accessibility profile

Map

Community observations

Time-based conditions

Confidence level

Recent reports

They save the place.

After visiting, they receive an optional prompt:

How was your experience?

They submit an observation.

That observation improves Haven for the next person.

32. Hackathon Value Proposition

Haven directly addresses the GatewayHacks:

Accessibility & Health track

The project focuses on improving accessibility information and helping people make informed decisions about public spaces.

Social Impact

Haven gives people information that conventional ratings platforms often overlook.

Technical Execution

The platform combines:

Database-backed place information

Community-generated observations

Personalized scoring

Interactive maps

Natural-language AI

Responsive web design

Innovation

Rather than defining accessibility as a universal binary property, Haven treats accessibility as personal and context-dependent.

Design & UX

The interface is designed around clarity, accessibility, and low cognitive load.

33. Landing Page Closing Message

At the bottom of the homepage:

Accessibility should be personal.

A place doesn't have to be "accessible" to everyone to be the right place for you.

Haven helps you understand the environment before you arrive.

[ Explore Haven ]

34. Development Instruction for Lovable

Build Haven as a polished, functional MVP rather than a static mockup.

Prioritize:

Functional navigation

Working search

Working filters

Realistic place data

Functional accessibility profiles

Working preference system

Personalized matching

Working observation submission

Functional AI assistant

Responsive accessible UI

Use realistic sample data for the initial prototype if external location APIs are unavailable.

The application should be structured cleanly so real location data and APIs can be integrated later.

Do not create fake claims of professional accessibility certification.

The final product should feel like a real consumer-facing accessibility discovery platform, not a generic AI demo.

HAVEN

Find spaces that fit you.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c79e3315-208d-40f2-ab50-ddf4a850a784).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
