import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const vaultPath = path.join(process.cwd(), "data", "vault");

// GET /api/categories - list all categories
export async function GET() {
  try {
    const entries = await fs.readdir(vaultPath, { withFileTypes: true });
    const categories = entries
      .filter((dirent) => dirent.isDirectory())
      .map((dirent) => ({
        id: dirent.name,
        name: dirent.name,
        description: "", // Could add a description.md or something
        createdAt: new Date().toISOString(), // Placeholder
      }));
    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to list categories" },
      { status: 500 },
    );
  }
}

// POST /api/categories - create a new category
export async function POST(request: NextRequest) {
  try {
    const { name, description } = await request.json();
    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }
    const categoryPath = path.join(vaultPath, name);
    await fs.mkdir(categoryPath, { recursive: true });
    // Optionally create a description.md
    if (description) {
      await fs.writeFile(
        path.join(categoryPath, "description.md"),
        description,
      );
    }
    return NextResponse.json({ id: name, name, description });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create category" },
      { status: 500 },
    );
  }
}

// DELETE /api/categories/[name] - delete a category and all its items
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> },
) {
  try {
    const { name } = await params;
    const categoryPath = path.join(vaultPath, name);

    // Check if category exists
    try {
      await fs.access(categoryPath);
    } catch {
      return NextResponse.json(
        { error: "Category not found" },
        { status: 404 },
      );
    }

    // Remove all files in category directory
    const files = await fs.readdir(categoryPath);
    await Promise.all(
      files.map((file) => fs.unlink(path.join(categoryPath, file))),
    );

    // Remove category directory
    await fs.rmdir(categoryPath);

    return NextResponse.json({ message: "Category deleted" });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete category" },
      { status: 500 },
    );
  }
}
