-- CreateTable
CREATE TABLE "sections" (
    "id" TEXT NOT NULL,
    "page" TEXT NOT NULL,
    "sectionType" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "subtitle" TEXT,
    "description" TEXT,
    "content" TEXT,
    "image" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "sections_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "sections_page_idx" ON "sections"("page");

-- CreateIndex
CREATE INDEX "sections_sectionType_idx" ON "sections"("sectionType");

-- CreateIndex
CREATE INDEX "sections_order_idx" ON "sections"("order");
