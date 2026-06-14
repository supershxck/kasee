import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";

const vaultPath = path.join(process.cwd(), "data", "vault");

// GET /api/categories/[name]/items/[id] - get a specific item
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ name: string; id: string }> },
) {
  try {
    const { name, id } = await params;
    const categoryPath = path.join(vaultPath, name);
    const filePath = path.join(categoryPath, `${id}.md`);

    const content = await fs.readFile(filePath, "utf-8");
    const { data, content: body } = matter(content);

    const item = {
      id: data.id,
      name: data.name,
      quantity: data.quantity || 1,
      attributes: data.attributes || {},
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
      category: name,
      notes: body.trim(),
    };

    return NextResponse.json(item);
  } catch {
    return NextResponse.json({ error: "Item not found" }, { status: 404 });
  }
}

// PUT /api/categories/[name]/items/[id] - update an item
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ name: string; id: string }> },
) {
  try {
    const { name, id } = await params;
    const {
      name: itemName,
      quantity = 1,
      attributes = {},
      notes = "",
    } = await request.json();
    if (!itemName) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const categoryPath = path.join(vaultPath, name);
    const filePath = path.join(categoryPath, `${id}.md`);

    // Check if file exists
    try {
      await fs.access(filePath);
    } catch {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    const existingContent = await fs.readFile(filePath, "utf-8");
    const { data: existingData } = matter(existingContent);

    const updatedData = {
      ...existingData,
      name: itemName,
      quantity,
      attributes,
      updatedAt: new Date().toISOString(),
    };

    const fileContent = matter.stringify(notes, updatedData);
    await fs.writeFile(filePath, fileContent);

    return NextResponse.json({
      id,
      name: itemName,
      quantity,
      attributes,
      createdAt: existingData.createdAt,
      updatedAt: updatedData.updatedAt,
      category: name,
      notes,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to update item" },
      { status: 500 },
    );
  }
}

// DELETE /api/categories/[name]/items/[id] - delete an item
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ name: string; id: string }> },
) {
  try {
    const { name, id } = await params;
    const categoryPath = path.join(vaultPath, name);
    const filePath = path.join(categoryPath, `${id}.md`);

    await fs.unlink(filePath);

    return NextResponse.json({ message: "Item deleted" });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete item" },
      { status: 500 },
    );
  }
}
