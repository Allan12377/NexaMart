import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("Failed to fetch products:", error);

    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      slug,
      description,
      price,
      image,
      stock,
      categoryId,
    } = body;

    if (!name || !slug || price === undefined || !categoryId) {
      return NextResponse.json(
        {
          error:
            "Name, slug, price and categoryId are required.",
        },
        { status: 400 }
      );
    }

    const numericPrice = Number(price);
    const numericStock = Number(stock ?? 0);

    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      return NextResponse.json(
        { error: "Price must be a valid positive number." },
        { status: 400 }
      );
    }

    if (!Number.isInteger(numericStock) || numericStock < 0) {
      return NextResponse.json(
        { error: "Stock must be a valid non-negative integer." },
        { status: 400 }
      );
    }

    const category = await prisma.category.findUnique({
      where: {
        id: categoryId,
      },
    });

    if (!category) {
      return NextResponse.json(
        { error: "Category not found." },
        { status: 404 }
      );
    }

    const existingProduct = await prisma.product.findUnique({
      where: {
        slug: String(slug).trim(),
      },
    });

    if (existingProduct) {
      return NextResponse.json(
        { error: "A product with this slug already exists." },
        { status: 409 }
      );
    }

    const product = await prisma.product.create({
      data: {
        name: String(name).trim(),
        slug: String(slug).trim(),
        description: description
          ? String(description).trim()
          : null,
        price: numericPrice,
        image: image ? String(image).trim() : null,
        stock: numericStock,
        categoryId,
      },
      include: {
        category: true,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Failed to create product:", error);

    return NextResponse.json(
      { error: "Failed to create product." },
      { status: 500 }
    );
  }
}