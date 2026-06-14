import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";
import { randomUUID } from "crypto";

const vaultPath = path.join(process.cwd(), "data", "vault");

// GET /api/categories/[name]/items - list items in category
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> },
) {
  try {
    const { name } = await params;
    const categoryPath = path.join(vaultPath, name);
    const files = await fs.readdir(categoryPath);
    const mdFiles = files.filter(
      (file) => file.endsWith(".md") && file !== "description.md",
    );

    const items = await Promise.all(
      mdFiles.map(async (file) => {
        const filePath = path.join(categoryPath, file);
        const content = await fs.readFile(filePath, "utf-8");
        const { data, content: body } = matter(content);
        return {
          id: data.id || file.replace(".md", ""),
          name: data.name,
          quantity: data.quantity || 1,
          attributes: data.attributes || {},
          createdAt: data.createdAt,
          updatedAt: data.updatedAt,
          category: name,
          notes: body.trim(),
        };
      }),
    );

    return NextResponse.json(items);
  } catch {
    return NextResponse.json(
      { error: "Failed to list items" },
      { status: 500 },
    );
  }
}

// POST /api/categories/[name]/items - create a new item in category
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> },
) {
  try {
    const { name: categoryName } = await params;
    const {
      name,
      quantity = 1,
      attributes = {},
      notes = "",
    } = await request.json();
    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const id = randomUUID();
    const categoryPath = path.join(vaultPath, categoryName);
    await fs.mkdir(categoryPath, { recursive: true });
    const filePath = path.join(categoryPath, `${id}.md`);

    const frontmatter = {
      id,
      name,
      quantity,
      attributes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const fileContent = matter.stringify(notes, frontmatter);
    await fs.writeFile(filePath, fileContent);

    return NextResponse.json({
      id,
      name,
      quantity,
      attributes,
      createdAt: frontmatter.createdAt,
      updatedAt: frontmatter.updatedAt,
      category: categoryName,
      notes,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to create item" },
      { status: 500 },
    );
  }
}
