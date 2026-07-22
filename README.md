  const {
    products,

    search,
    setSearch,

    category,
    setCategory,

    updateQuantity,
  } = useCreateOrder();

  const [sortBy, setSortBy] =
    useState("recommended");

  const [selectedSupplier, setSelectedSupplier] =
    useState("1");

  const handleAdd = (
    productId: string,
    variantId: string,
    quantity: number
  ) => {
    updateQuantity(
      productId,
      variantId,
      quantity
    );
  };
   {/* PageSectionHeader */}
      <PageSectionHeader
        title="Create New Order"
        current="Search Products"
        onBack={() => navigate(-1)}
      />

      {/* Stepper */}
      <OrderStepper current={1} />

      {/* Header */}
      <CreateOrderHeader
        search={search}
        onSearch={setSearch}
        sortBy={sortBy}
        onSort={setSortBy}
        onCompare={() =>
          console.log("Compare")
        }
      />

      {/* Products */}
      <div className="flex flex-col gap-6 xl:flex-row">
        <CategorySidebar
          categories={mockCategories}
          selected={category}
          onChange={setCategory}
        />

        <div className="flex-1">
          <ProductGrid
            products={products}
            onAdd={handleAdd}
          />
        </div>
      </div>

      {/* Compare */}
      <CompareProducts
        products={mockCompare}
        selectedId={selectedSupplier}
        onSelect={setSelectedSupplier}
      />

      {/* Summary */}
      <OrderSummary
        items={mockSummary}
        subtotal={18}
        vat={2.5}
        delivery={5}
        total={25.5}
        onContinue={() =>
          console.log("Continue")
        }
      />