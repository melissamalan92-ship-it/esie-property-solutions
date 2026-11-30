# Updates needed in the two summer guide PDFs

Hi Joe,

Thanks for the SEO work. I've merged it with a few changes made on the site on 26 November, and the two PDFs in `public/downloads/` no longer match the site. Only the finished PDFs are in the project, so could you update them from your source files?

The combined site is on the local branch `seo-combined`; `src/app/esie-content.ts` has the final services and FAQ wording.

## 1. The services are now six, not seven

Repatriation of funds has been merged into Finance, and a few items were removed or reordered. Please use this list wherever the services appear:

1. **Property Acquisition & Advisory:** Property sourcing · Estate agent introductions · Market research · Due diligence · Purchase guidance *(was "Purchase coordination")*
2. **Finance, Mortgages & Repatriation:** Non-resident mortgages · Banking arrangements · Currency exchange · Exchange-control requirements · Repatriation *("Home loans" and "Transfers of funds" removed)*
3. **Legal, Transfer & Registration:** Assistance with contracts and legal requirements · Introduction to conveyancers · Ownership transfer · Registration of entities *("Documentation" removed)*
4. **Corporate & Ownership Structuring:** Personal ownership · Company or corporate ownership · Trust structures
5. **Tax Advisory & Compliance:** VAT · Income tax · Dividends tax · Capital gains tax · Transfer duty
6. **Accounting & Financial Reporting:** Bookkeeping · Annual financial statements · Statutory returns · Secretarial declarations · Reporting *(new order)*

Where the services list is:
- Buying guide, page 11 (the services grid)
- Area guide, page 20 (the services list)

## 2. Wording: ESIE connects people, it doesn't run everything

Melissa signed off new wording so that ESIE comes across as bringing people together, not overseeing the whole purchase.

| Where | Now says | Change to |
|---|---|---|
| Buying guide p2 (contents) | "One coordinator, trusted experts" | e.g. "Trusted experts, brought together" |
| Buying guide p4, area guide p20 | "We bring trusted, authorised experts together and keep you updated at every step." | "We bring trusted, authorised experts together to work with you." |
| Buying guide p9 | "…and we'll coordinate each step from there." | e.g. "…and we'll connect you with the right people from there." |
| Buying guide p11 | "ESIE brings trusted, authorised experts together and keeps you updated at every step." | "ESIE brings trusted, authorised experts together to work with you." |
| Buying guide p12 | "One coordinator for everything a buyer from abroad needs." | e.g. "The right specialists for everything a buyer from abroad needs." |
| Buying guide p12 | "We coordinate the whole process from start to finish, bringing in trusted, authorised professionals." | "We bring it all together, from start to finish, with trusted, authorised professionals." |
| Area guide p20 | "One coordinator, from first search to final transfer." | e.g. "The right people, from first search to final transfer." |

Lines starting "e.g." are suggestions; the others are Melissa's signed-off words.

These stay as they are, because the website still uses them: the step name "Coordinated support", and the disclaimer "ESIE coordinates access to professional partners…".

## 3. The V&A Waterfront is now its own place (20, not 19)

On the Explore map, the V&A Waterfront now has its own dot. "City Bowl" and "V&A Waterfront" are separate places, so the site has **20 places**.

The Waterfront's details on the site:
- **Features:** Harbour living · Restaurants & shops · Marina apartments
- **Photo:** `/images/marina.jpg`, with three labels:
  - "Waterfront living": apartments and hotels right on the quay
  - "The marina": yachts and charter boats moored below
  - "Harbour views": covered terraces looking straight over the water

**Area guide:**
- **p1 (cover):** "Nineteen places…" becomes "Twenty places…"
- **p2 (contents):**
  - "Nineteen places, one page each way in" becomes "Twenty places…"
  - "All nineteen places, numbered" becomes "All twenty places…"
  - "The city: City Bowl, Tamboerskloof, Higgovale" needs the V&A Waterfront added
  - The page numbers will shift if a page is added
- **p3 (map):** split place 1 into City Bowl and V&A Waterfront, and renumber the places after it
- **p5–6 (The city):**
  - Separate profiles for City Bowl and V&A Waterfront
  - Check the City Bowl features: on the site they're City living · Walkable · Table Mountain views
  - Keep the 39% Lightstone figure (Cape Town CBD) with whichever profile it belongs to
- **p19 (side by side):** split row 1 into two rows

**Buying guide:**
- **p2:** "The map: nineteen places to explore" and "Where to look: nineteen places…" become twenty
- **p8:** "Nineteen places to explore", "All nineteen are profiled…", and the map with its list

Once the PDFs are updated, the Home page's download card needs a matching change. It currently says "Nineteen places, from the city and the Atlantic Seaboard…" (in `src/app/esie-markup.ts`), and I'll change it to "Twenty" at the same time. If either guide's page count changes, the "12 pages" and "20 pages" on the card need updating too.

Thanks!
