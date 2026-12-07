/*
 * Part 0 - The Buggy JavaScript

 * function calculateOrderTotal(items,discount){
    let total=0
    for(let i=0;i<items.length;i++){
        total+= items[i].price * items[i].quantity;
    }
    return total - discount;
}
const order = { customer: "layla", 
    items:[{price:"250 EGP",quantity: 2},{price: 100, quantity: 1}]};
    console.log(calculateOrderTotal(order.items,"50"))
    console.log(order.shippingAddress.city);
 * 
 * JavaScript is dynamically typed doesn't check the type during the compile-time
 *
 * 
 */

// ============================================================
// Part 1 - Add Types
// ============================================================

/*function calculateOrderTotal(items: {price: number; quantity: number}[]
    ,discount: number):number {
    let total=0
    for(let i=0;i<items.length;i++){
        total+= items[i].price * items[i].quantity;
    }
    return total - discount;
}*/
//const order = { customer: "layla", 
   // items:[{price:"250 EGP",quantity: 2},{price: 100, quantity: 1}]};
   // console.log(calculateOrderTotal(order.items,"50"))
   // console.log(order.shippingAddress.city);








// ============================================================
// Part 2 - Order Status
// ============================================================

type OrderStatus= "pending" | "shipped" | "delivered" | "cancelled";
function canCancelOrder(status: OrderStatus): boolean {
if (status ==="pending" || status ==="shipped"){
    return true;
}
else {
    return false;
}
}
console.log(canCancelOrder("pending"));
console.log(canCancelOrder("delivered"));
//console.log(canCancelOrder("refunded"));








// ============================================================
// Part 3 - Warehouse Bins
// ============================================================

type WarehouseBin = [Aisle:number, shelf:number];
const bin1: WarehouseBin = [4,12];
console.log(bin1)
//const bin2: WarehouseBin = [12,"A"];




// ============================================================
// Part 4 - Products and Orders
// ============================================================


// a) Interfaces //
interface Product {
    id: string;
    name: string;
    price: number;
    costPrice: number;
}
interface OrderItem {
    product: Product;
    quantity: number;
}
interface Order {
    id: string;
    customer: string;
    items: OrderItem[];
    status: OrderStatus;
    shippedAt?: string;
    readonly createdAt: string;
}

// b) Create some data //

const product: Product = {
    id: "101",
    name: "GTA 6",
    price: 5000,
    costPrice: 2500,
};
const pendingOrder: Order = {
   id: "Ord-01",
    customer: "Layla",
items: [
    {product:product , quantity:2}
],
status: "pending", 
createdAt: new Date().toISOString()
};

// c) Ship it //

pendingOrder.status = "shipped";
pendingOrder.shippedAt = new Date().toISOString();
console.log(pendingOrder);
//pendingOrder.status = "refunded";

// d) Test `readonly` //

//pendingOrder.createdAt = "2020-01-01"

// e) Update the total function //

function calculateOrderTotal(items: OrderItem[], discount: number = 0): number {
    let total=0
    for(let i=0;i<items.length;i++){
        total+= items[i].product.price * items[i].quantity;
    }
    return total - discount;
}
console.log(calculateOrderTotal(pendingOrder.items));


// ============================================================
// Part 5 - Type Narrowing
// ============================================================

const products: Product[] = [product];
function findProductById(products: Product[] , id: string | number): Product | undefined {
let  searchId:string;
if (typeof id ==="number"){
    searchId = id.toString();
}
else {
    searchId = id;
}
return products.find((p) => p.id === searchId);
}
console.log(findProductById(products,"101"));
console.log(findProductById(products,101));
const missingProduct = findProductById(products,"999");
if(missingProduct){
console.log("Found:",missingProduct.name);
}
else {
    console.log("Product not found");
}

// ============================================================
// Part 6 - Generics
// ============================================================

function getFirst <T>(arr:T[]): T | undefined {
    return arr[0];
}
console.log(getFirst(pendingOrder.items))
console.log(getFirst(["Spider-Man","Iron-Man","Thor"]));
console.log(getFirst([]));
interface ApiResponse<T> {
  data: T;
  message: string;
}
const orderResponse: ApiResponse <Order> = {
    data: pendingOrder,
    message: "Order fetched successfully",
};
const productResponse: ApiResponse <Product> = {
    data: product,
    message: "Product fetched successfully",
};
console.log(orderResponse);
console.log(productResponse);

// const invalidResponse: ApiResponse<Order> = {
//     data: "not an order",
//     message: "This must fail",
// };

// ============================================================
// Part 7 - Utility Types
// ============================================================

type NewProduct = Omit<Product , "id">;
type ProductPreview = Pick<Product , "id" | "name">;
type ProductUpdate = Partial<Omit<Product,"id">>;
type PublicProduct = Omit<Product, "costPrice">;

const newProd: NewProduct = { name: "FIFA 26", price: 3000, costPrice: 1500,};
const preview: ProductPreview = { id: "101", name: "GTA 6" };
const update: ProductUpdate = { price: 4500 };
const publicProd: PublicProduct = { id: "101", name: "GTA 6", price: 5000 };

console.log(newProd);
console.log(preview);
console.log(update);
console.log(publicProd);

function createProduct(input: NewProduct): Product {
    return {
        id: "102",
        ...input,
    };
}
console.log(createProduct(newProd));

function updateProduct(product: Product, changes: ProductUpdate): Product {
    return {
        ...product,
        ...changes,
    };
}
const updatedProduct = updateProduct(product, {price: 4000});
console.log("Original:", product);
console.log("Updated:", updatedProduct);

function toPublicProduct(product: Product): PublicProduct {
    return {
        id: product.id,
        name: product.name,
        price: product.price,

    };
}
const publicResult = toPublicProduct(product);
console.log(publicResult);
//console.log(publicResult.costPrice);