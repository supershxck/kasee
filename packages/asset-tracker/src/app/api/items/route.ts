import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';

const vaultPath = path.join(process.cwd(), 'data', 'vault');

// GET /api/items - get all items across all categories
export async function GET() {
  try {
    const categories = await fs.readdir(vaultPath);
    const allItems = [];

    for (const category of categories) {
      const categoryPath = path.join(vaultPath, category);
      const stat = await fs.stat(categoryPath);
      if (!stat.isDirectory()) continue;

      const files = await fs.readdir(categoryPath);
      const mdFiles = files.filter(file => file.endsWith('.md') && file !== 'description.md');

      for (const file of mdFiles) {
        const filePath = path.join(categoryPath, file);
        const content = await fs.readFile(filePath, 'utf-8');
        const { data, content: body } = matter(content);
        allItems.push({
          id: data.id || file.replace('.md', ''),
          name: data.name,
          quantity: data.quantity || 1,
          attributes: data.attributes || {},
          createdAt: data.createdAt,
          updatedAt: data.updatedAt,
          category,
          notes: body.trim(),
        });
      }
    }

    return NextResponse.json(allItems);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch items' }, { status: 500 });
  }
}
