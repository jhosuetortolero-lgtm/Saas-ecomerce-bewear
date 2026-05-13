import { desc } from "drizzle-orm";
import Image from "next/image";

import CategorySelector from "@/components/common/category-selector";
import Footer from "@/components/common/footer";
import { Header } from "@/components/common/header";
import ProductList from "@/components/common/product-list";
import { db, hasDatabaseUrl } from "@/db";
import { productTable } from "@/db/schema";

const Home = async () => {
  if (!hasDatabaseUrl) {
    return (
      <>
        <Header />
        <main className="space-y-6 px-5 py-10">
          <div className="rounded-3xl border border-dashed p-6">
            <h1 className="text-2xl font-semibold">Banco nao configurado</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Preencha o arquivo .env.local com a DATABASE_URL para carregar os
              produtos da aula-05.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              O arquivo ja foi criado na raiz do projeto com os campos
              necessarios.
            </p>
          </div>
          <Footer />
        </main>
      </>
    );
  }

  const products = await db.query.productTable.findMany({
    with: {
      variants: true,
    },
  });
  const newlyCreatedProducts = await db.query.productTable.findMany({
    orderBy: [desc(productTable.createdAt)],
    with: {
      variants: true,
    },
  });
  const categories = await db.query.categoryTable.findMany({});

  return (
    <>
      <Header />
      <div className="space-y-6">
        <div className="px-5">
          <Image
            src="/banner-01.png"
            alt="Leve uma vida com estilo"
            height={0}
            width={0}
            sizes="100vw"
            className="h-auto w-full"
          />
        </div>

        <ProductList products={products} title="Mais vendidos" />

        <div className="px-5">
          <CategorySelector categories={categories} />
        </div>

        <div className="px-5">
          <Image
            src="/banner-02.png"
            alt="Leve uma vida com estilo"
            height={0}
            width={0}
            sizes="100vw"
            className="h-auto w-full"
          />
        </div>

        <ProductList products={newlyCreatedProducts} title="Novos produtos" />
        <Footer />
      </div>
    </>
  );
};

export default Home;
