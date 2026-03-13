-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'MANAGER');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'MANAGER',

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Order" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "contact" TEXT NOT NULL,
    "dueDate" TIMESTAMP(3),
    "validationDate" TIMESTAMP(3),
    "deliveryDate" TIMESTAMP(3),
    "location" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "Order_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Product" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "thumbnail" TEXT,
    "price" INTEGER NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductOrder" (
    "id" TEXT NOT NULL,
    "productNumber" INTEGER NOT NULL,
    "productRibonColorPresentationId" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,

    CONSTRAINT "ProductOrder_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductRibonColorPresentation" (
    "id" TEXT NOT NULL,
    "image" TEXT,
    "productId" TEXT NOT NULL,
    "ribonColorSetId" TEXT NOT NULL,

    CONSTRAINT "ProductRibonColorPresentation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RibonColorSet" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "RibonColorSet_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RibonColor" (
    "id" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "RibonColor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_RibonColorToRibonColorSet" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_RibonColorToRibonColorSet_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "_RibonColorToRibonColorSet_B_index" ON "_RibonColorToRibonColorSet"("B");

-- AddForeignKey
ALTER TABLE "ProductOrder" ADD CONSTRAINT "ProductOrder_productRibonColorPresentationId_fkey" FOREIGN KEY ("productRibonColorPresentationId") REFERENCES "ProductRibonColorPresentation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductOrder" ADD CONSTRAINT "ProductOrder_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductRibonColorPresentation" ADD CONSTRAINT "ProductRibonColorPresentation_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductRibonColorPresentation" ADD CONSTRAINT "ProductRibonColorPresentation_ribonColorSetId_fkey" FOREIGN KEY ("ribonColorSetId") REFERENCES "RibonColorSet"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RibonColorToRibonColorSet" ADD CONSTRAINT "_RibonColorToRibonColorSet_A_fkey" FOREIGN KEY ("A") REFERENCES "RibonColor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RibonColorToRibonColorSet" ADD CONSTRAINT "_RibonColorToRibonColorSet_B_fkey" FOREIGN KEY ("B") REFERENCES "RibonColorSet"("id") ON DELETE CASCADE ON UPDATE CASCADE;
