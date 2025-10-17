db.products.insertMany([
   { "_id": "P1001", "name": "Wireless Mouse", "category": "Electronics", "price": 799, "stock_quantity": 50, "supplier": "TechSource", "dimensions": { "h": 4.0, "w": 6.2, "wt": 85 } },
   { "_id": "P1002", "name": "Mechanical Keyboard", "category": "Electronics", "price": 2499, "stock_quantity": 20, "supplier": "TechSource", "dimensions": { "h": 3.8, "w": 44.0, "wt": 820 } },
   { "_id": "P1008", "name": "Portable SSD", "category": "Storage", "price": 5999, "stock_quantity": 18, "supplier": "NovaSupply", "dimensions": { "h": 1.0, "w": 7.0, "wt": 52 } },
   { "_id": "P1010", "name": "Smartwatch", "category": "Electronics", "price": 7999, "stock_quantity": 12, "supplier": "ByteCom", "dimensions": { "h": 1.2, "w": 4.0, "wt": 38 } },
   { "_id": "P1018", "name": "Tablet", "category": "Electronics", "price": 15999, "stock_quantity": 8, "supplier": "ByteCom", "dimensions": { "h": 0.7, "w": 24.8, "wt": 490 } }
]);
db.orders.insertMany([
   { "order_id": "O2001", "product_id": "P1001", "quantity": 2, "order_date": ISODate("2025-09-25T10:30:00Z"), "status": "pending" },
   { "order_id": "O2002", "product_id": "P1002", "quantity": 1, "order_date": ISODate("2025-09-26T15:45:00Z"), "status": "shipped" },
   { "order_id": "O2003", "product_id": "P1010", "quantity": 1, "order_date": ISODate("2025-09-27T09:00:00Z"), "status": "pending" }
]);
db.orders.aggregate([
  { $match: { status: "pending" } },
  {
    $lookup: {
      from: "products",
      localField: "product_id",
      foreignField: "_id",
      as: "product"
    }
  },
  { $unwind: "$product" },
  {
    $project: {
      _id: 0,
      product_name: "$product.name",
      quantity: 1
    }
  }
]);

db.orders.createIndex({ product_id: 1, status: 1 });
db.orders.aggregate([
  {
    $match: {
      product_id: "P1001",
      order_date: {
        $gte: ISODate("2025-09-01T00:00:00Z"),
        $lte: ISODate("2025-09-30T23:59:59Z")
      }
    }
  },
  {
    $project: {
      _id: 0,
      order_id: 1,
      order_date: 1,
      product_id: 1
    }
  },
  { $sort: { order_date: 1 } }
]);
