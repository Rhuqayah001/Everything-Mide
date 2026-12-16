/* ===== Product data and image helper =====
   Photos are free-to-use images from Unsplash (https://unsplash.com/license).
   To swap a photo, replace the ID string with another Unsplash photo ID. */
const IMG = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

const PRODUCTS = [
  { id: 1,  name: "Monochrome Shirt Dress",   price: 48500, cat: "women", isNew: true,  featured: true,  img: "1601597565151-70c4020dc0e1", alt: "Woman wearing a black and white long-sleeve dress" },
  { id: 2,  name: "Ivory Tailored Blazer",    price: 75000, cat: "women", isNew: true,  featured: true,  img: "1571513722275-4b41940f54b8", alt: "Woman wearing a white tailored blazer" },
  { id: 3,  name: "Satin Cami Top",           price: 18500, cat: "women", isNew: false, featured: false, img: "1606143412458-acc5f86de897", alt: "Woman wearing a black spaghetti strap top" },
  { id: 4,  name: "Classic Leather Jacket",   price: 68000, cat: "women", isNew: false, featured: true,  img: "1611095006856-19f5ffdca7f1", alt: "Woman in a brown leather jacket and blue denim jeans" },
  { id: 5,  name: "Longline Wool Coat",       price: 89000, cat: "women", isNew: true,  featured: true,  img: "1517462964-21fdcec3f25b",   alt: "Woman wearing a long grey and brown coat" },
  { id: 6,  name: "Chocolate Cami Top",       price: 19500, cat: "women", isNew: false, featured: false, img: "1542513217-0b0eedf7005d",   alt: "Woman wearing a brown spaghetti strap top" },
  { id: 7,  name: "Checked Shirt & White Trousers", price: 45000, cat: "men", isNew: true, featured: true, img: "1626557981101-aae6f84aa6ff", alt: "Man in a blue checkered shirt and white trousers" },
  { id: 8,  name: "Classic White Polo",       price: 16500, cat: "men",   isNew: false, featured: true,  img: "1537261131936-3cdff36a1ac9", alt: "Man wearing a white polo shirt and red sneakers" },
  { id: 9,  name: "Everyday Oxford Shirt",    price: 24500, cat: "men",   isNew: false, featured: false, img: "1552252059-9d77e4059ad1",   alt: "Man in a white dress shirt and distressed blue jeans" },
  { id: 10, name: "Red Knit Sweater",         price: 28000, cat: "men",   isNew: true,  featured: true,  img: "1642886512785-b5fee9faad7f", alt: "Man wearing a red sweater and black pants" },
  { id: 11, name: "Tan Utility Jacket",       price: 52000, cat: "men",   isNew: false, featured: true,  img: "1617114919297-3c8ddb01f599", alt: "Man in a tan jacket and blue jeans leaning on a stone wall" },
  { id: 12, name: "Heritage Straight Denim",  price: 32000, cat: "men",   isNew: true,  featured: false, img: "1617178388553-a9d022974a5c", alt: "Blue denim jeans with a brown leather belt" }
];
