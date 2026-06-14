# Asset Tracker Project Spine

## Goals

- Build a modern, creative, and versatile asset tracker web application.
- Imitate Ruby on Rails structure (MVC-like) but implemented in Next.js for a more contemporary feel.
- Track various categories: clothes, food, furniture, tech, and allow users to add custom categories.
- Enable users to add their own information/attributes to items flexibly.
- Integrate with Obsidian by storing data in Markdown files within a vault structure, allowing seamless connection to Obsidian for note-taking and knowledge management.
- Provide efficient data visualization for wardrobe, fridge/pantry, furniture/tech, and custom views.

## Architecture

- **Frontend**: Next.js with React components, styled with Tailwind CSS for a modern UI.
- **Backend**: Next.js API routes handling CRUD operations.
- **Storage**: Obsidian-style vault using folders for categories and Markdown (.md) files for items. Each item file contains frontmatter (YAML) for structured data like name, quantity, attributes, and optional body for notes.
- **Data Visualization**: Use Chart.js or similar library to visualize item data, such as counts by attributes.
- **File Structure**:
  - `data/vault/`: Root of the vault.
    - `CategoryName/`: Folder for each category.
      - `itemId.md`: Markdown file for each item.
      - `description.md`: Optional category description.

## Current Status

- Project fully implemented with Next.js, TypeScript, Tailwind CSS.
- Storage switched to Markdown vault for Obsidian compatibility.
- Categories API implemented: GET to list categories, POST to create new ones.
- Global items page with add form for selecting category.
- Dashboard with clear data visualization and sub-tabs for Overview, Categories, Items Viz.
- Tab navigation added to main page for Categories, Items, and Dashboard.
- Items stored as MD files with frontmatter in vault structure, compatible with Obsidian for direct editing.

## Tasks

1. **Setup Project Structure** (Completed): Initialized Next.js app with necessary dependencies.
2. **Design Database Schema** (Completed): Initially designed Prisma schema, but switched to Markdown.
3. **Implement Backend API** (Completed): Categories and items CRUD with MD file storage.
4. **Build Frontend UI** (Completed): Created components for categories, items, dashboard.
5. **Add Data Visualization** (Completed): Implemented charts for categories and items.
6. **Integrate Frontend Backend** (Completed): Seamless data flow via API.
7. **Add Dynamic Categories** (Completed): Users can add categories dynamically.
8. **Test and Debug** (Completed): App running, issues fixed.
9. **Switch to Obsidian Storage** (Completed): Adopted MD vault structure.
10. **Create Spine Document** (Completed): This document.

## Debugging Attempts

- **Prisma Migration Failure**: Initial attempt used Prisma with SQLite. Migration failed due to missing `dotenv` package for loading `.env`. Installed `dotenv`, but switched to Markdown storage instead for better versatility and Obsidian integration.
- No other major issues yet.

## Notes

- Versatility: Attributes stored as JSON in frontmatter allow flexible custom fields without schema changes.
- Obsidian Integration: Users can point their Obsidian vault to `data/vault` or sync via Git for external access.
- Modern Feel: Use of Next.js app router, TypeScript, and Tailwind for clean, responsive UI.
