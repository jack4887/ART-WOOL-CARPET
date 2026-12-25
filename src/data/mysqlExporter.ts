import { Product, Order, Warehouse, Customer, CustomCarpetRequest, Supplier } from '../types';

export function generateMySQLSchema(): string {
  return `-- ========================================================
-- ART WOOL CARPET - MySQL Database Schema DDL
-- Generated for Client: Art Wool Carpet (Migdigit IT Solution)
-- Target RDBMS: MySQL 8.0 / MariaDB 10.5+
-- ========================================================

CREATE DATABASE IF NOT EXISTS art_wool_carpet_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE art_wool_carpet_db;

-- 1. Categories Table
CREATE TABLE IF NOT EXISTS categories (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(128) NOT NULL,
  slug VARCHAR(128) UNIQUE NOT NULL,
  parent_id VARCHAR(64) NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Products Master Table
CREATE TABLE IF NOT EXISTS products (
  id VARCHAR(64) PRIMARY KEY,
  sku VARCHAR(64) UNIQUE NOT NULL,
  barcode VARCHAR(128) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  name_ar VARCHAR(255),
  brand VARCHAR(128) NOT NULL,
  collection VARCHAR(128) NOT NULL,
  category VARCHAR(128) NOT NULL,
  subcategory VARCHAR(128),
  short_description TEXT,
  description LONGTEXT,
  status ENUM('In Stock', 'Low Stock', 'Out of Stock', 'Pre-Order') DEFAULT 'In Stock',
  base_price_aed DECIMAL(10,2) NOT NULL,
  price_per_sqft_aed DECIMAL(10,2) NOT NULL,
  discount_percentage INT DEFAULT 0,
  is_featured TINYINT(1) DEFAULT 0,
  is_new_arrival TINYINT(1) DEFAULT 0,
  is_best_seller TINYINT(1) DEFAULT 0,
  is_flash_sale TINYINT(1) DEFAULT 0,
  rating DECIMAL(3,2) DEFAULT 5.00,
  review_count INT DEFAULT 0,
  material VARCHAR(128) NOT NULL,
  wool_type VARCHAR(128),
  weaving_method ENUM('Handmade', 'Hand-Knotted', 'Hand-Tufted', 'Machine-Made', 'Flat-Weave') NOT NULL,
  origin VARCHAR(128) NOT NULL,
  pattern VARCHAR(128) NOT NULL,
  primary_color VARCHAR(64) NOT NULL,
  shape VARCHAR(64) NOT NULL,
  pile_height_mm DECIMAL(5,2),
  thickness_mm DECIMAL(5,2),
  weight_kg DECIMAL(5,2),
  knot_density_per_sq_in INT,
  care_instructions TEXT,
  images JSON,
  room_image TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Product Sizes Table
CREATE TABLE IF NOT EXISTS product_sizes (
  id VARCHAR(64) PRIMARY KEY,
  product_id VARCHAR(64) NOT NULL,
  label VARCHAR(64) NOT NULL,
  width_feet DECIMAL(5,2) NOT NULL,
  length_feet DECIMAL(5,2) NOT NULL,
  area_sq_ft DECIMAL(6,2) NOT NULL,
  price_multiplier DECIMAL(5,2) NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Warehouses Table
CREATE TABLE IF NOT EXISTS warehouses (
  id VARCHAR(64) PRIMARY KEY,
  code VARCHAR(32) UNIQUE NOT NULL,
  name VARCHAR(128) NOT NULL,
  location VARCHAR(255) NOT NULL,
  city VARCHAR(64) NOT NULL,
  capacity_sq_ft DECIMAL(10,2),
  manager_name VARCHAR(128),
  phone VARCHAR(32)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Inventory Table
CREATE TABLE IF NOT EXISTS inventory (
  id INT AUTO_INCREMENT PRIMARY KEY,
  warehouse_id VARCHAR(64) NOT NULL,
  product_id VARCHAR(64) NOT NULL,
  size_id VARCHAR(64) NOT NULL,
  stock_qty INT NOT NULL DEFAULT 0,
  UNIQUE KEY warehouse_product_size (warehouse_id, product_id, size_id),
  FOREIGN KEY (warehouse_id) REFERENCES warehouses(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. Customers Table
CREATE TABLE IF NOT EXISTS customers (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(128) NOT NULL,
  email VARCHAR(128) UNIQUE NOT NULL,
  phone VARCHAR(32) NOT NULL,
  customer_group ENUM('Retail', 'Wholesale', 'VIP', 'Corporate') DEFAULT 'Retail',
  discount_percentage INT DEFAULT 0,
  credit_limit_aed DECIMAL(10,2) DEFAULT 0.00,
  outstanding_balance_aed DECIMAL(10,2) DEFAULT 0.00,
  total_orders INT DEFAULT 0,
  total_spent_aed DECIMAL(12,2) DEFAULT 0.00,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. Orders Table
CREATE TABLE IF NOT EXISTS orders (
  id VARCHAR(64) PRIMARY KEY,
  order_number VARCHAR(64) UNIQUE NOT NULL,
  customer_id VARCHAR(64),
  customer_name VARCHAR(128) NOT NULL,
  customer_email VARCHAR(128) NOT NULL,
  customer_phone VARCHAR(32) NOT NULL,
  shipping_address JSON NOT NULL,
  delivery_method ENUM('Standard', 'Express', 'Store Pickup', 'Scheduled') NOT NULL,
  payment_method ENUM('Credit Card', 'Apple Pay', 'Cash on Delivery', 'Bank Transfer') NOT NULL,
  payment_status ENUM('Paid', 'Pending', 'Refunded') DEFAULT 'Pending',
  order_status ENUM('Order Received', 'Confirmed', 'Processing', 'Packed', 'Dispatched', 'Out for Delivery', 'Delivered', 'Cancelled') DEFAULT 'Order Received',
  tracking_number VARCHAR(64),
  subtotal_aed DECIMAL(10,2) NOT NULL,
  discount_aed DECIMAL(10,2) DEFAULT 0.00,
  shipping_fee_aed DECIMAL(10,2) DEFAULT 0.00,
  tax_aed DECIMAL(10,2) DEFAULT 0.00,
  total_aed DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 8. Order Items Table
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id VARCHAR(64) NOT NULL,
  product_id VARCHAR(64) NOT NULL,
  size_label VARCHAR(64) NOT NULL,
  quantity INT NOT NULL,
  unit_price_aed DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 9. Custom Carpet Quotations Table
CREATE TABLE IF NOT EXISTS custom_carpet_requests (
  id VARCHAR(64) PRIMARY KEY,
  request_number VARCHAR(64) UNIQUE NOT NULL,
  customer_name VARCHAR(128) NOT NULL,
  email VARCHAR(128) NOT NULL,
  phone VARCHAR(32) NOT NULL,
  project_type ENUM('Villa', 'Hotel', 'Mosque', 'Office', 'Residential', 'Other') NOT NULL,
  length_ft DECIMAL(6,2) NOT NULL,
  width_ft DECIMAL(6,2) NOT NULL,
  total_sq_ft DECIMAL(8,2) NOT NULL,
  shape VARCHAR(64) NOT NULL,
  material_preference VARCHAR(128) NOT NULL,
  color_palette VARCHAR(128) NOT NULL,
  design_style VARCHAR(128) NOT NULL,
  estimated_budget_aed DECIMAL(10,2),
  status ENUM('Pending Review', 'Quotation Sent', 'Approved', 'In Production', 'Rejected') DEFAULT 'Pending Review',
  quoted_price_aed DECIMAL(10,2),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 10. Audit Logs Table
CREATE TABLE IF NOT EXISTS audit_logs (
  id VARCHAR(64) PRIMARY KEY,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  user_role VARCHAR(64) NOT NULL,
  user_name VARCHAR(128) NOT NULL,
  action VARCHAR(128) NOT NULL,
  details TEXT,
  ip_address VARCHAR(45)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 11. Site Configuration Settings Table
CREATE TABLE IF NOT EXISTS site_settings (
  setting_key VARCHAR(128) PRIMARY KEY,
  setting_value LONGTEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 12. Payment Gateways & Merchant Account Config Table
CREATE TABLE IF NOT EXISTS payment_gateways (
  gateway_id VARCHAR(64) PRIMARY KEY,
  gateway_name VARCHAR(128) NOT NULL,
  is_enabled TINYINT(1) DEFAULT 0,
  is_test_mode TINYINT(1) DEFAULT 1,
  credentials JSON NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
`;
}

export function generateMySQLSeedSQL(products: Product[], warehouses: Warehouse[], customers: Customer[], orders: Order[]): string {
  let sql = `-- MySQL Data Dump for Art Wool Carpet\n-- Exported on ${new Date().toISOString()}\n\n`;

  sql += generateMySQLSchema() + `\n\n-- ========================================================\n-- SEED DATA INSERTS\n-- ========================================================\n\n`;

  // Warehouses
  warehouses.forEach((wh) => {
    sql += `INSERT INTO warehouses (id, code, name, location, city, capacity_sq_ft, manager_name, phone) VALUES (${q(wh.id)}, ${q(wh.code)}, ${q(wh.name)}, ${q(wh.location)}, ${q(wh.city)}, ${wh.capacitySqFt}, ${q(wh.managerName)}, ${q(wh.phone)}) ON DUPLICATE KEY UPDATE name=VALUES(name);\n`;
  });

  sql += `\n`;

  // Products
  products.forEach((p) => {
    const imagesJson = JSON.stringify(p.images);
    sql += `INSERT INTO products (id, sku, barcode, name, name_ar, brand, collection, category, subcategory, short_description, description, status, base_price_aed, price_per_sqft_aed, discount_percentage, is_featured, is_new_arrival, is_best_seller, is_flash_sale, rating, review_count, material, wool_type, weaving_method, origin, pattern, primary_color, shape, pile_height_mm, thickness_mm, weight_kg, knot_density_per_sq_in, care_instructions, images, room_image) VALUES (
      ${q(p.id)}, ${q(p.sku)}, ${q(p.barcode)}, ${q(p.name)}, ${q(p.nameAr || '')}, ${q(p.brand)}, ${q(p.collection)}, ${q(p.category)}, ${q(p.subcategory)}, ${q(p.shortDescription)}, ${q(p.description)}, ${q(p.status)}, ${p.basePrice}, ${p.pricePerSqFt}, ${p.discountPercentage || 0}, ${p.isFeatured ? 1 : 0}, ${p.isNewArrival ? 1 : 0}, ${p.isBestSeller ? 1 : 0}, ${p.isFlashSale ? 1 : 0}, ${p.rating}, ${p.reviewCount}, ${q(p.specifications.material)}, ${q(p.specifications.woolType || '')}, ${q(p.specifications.weavingMethod)}, ${q(p.specifications.origin)}, ${q(p.specifications.pattern)}, ${q(p.specifications.primaryColor)}, ${q(p.specifications.shape)}, ${p.specifications.pileHeightMm}, ${p.specifications.thicknessMm}, ${p.specifications.weightKg}, ${p.specifications.knotDensityPerSqIn || 0}, ${q(p.specifications.careInstructions)}, ${q(imagesJson)}, ${q(p.roomImage || '')}
    ) ON DUPLICATE KEY UPDATE name=VALUES(name);\n`;

    p.sizes.forEach((sz) => {
      sql += `  INSERT INTO product_sizes (id, product_id, label, width_feet, length_feet, area_sq_ft, price_multiplier) VALUES (${q(sz.id)}, ${q(p.id)}, ${q(sz.label)}, ${sz.widthFeet}, ${sz.lengthFeet}, ${sz.areaSqFt}, ${sz.priceMultiplier}) ON DUPLICATE KEY UPDATE label=VALUES(label);\n`;
    });
  });

  sql += `\n`;

  // Customers
  customers.forEach((c) => {
    sql += `INSERT INTO customers (id, name, email, phone, customer_group, discount_percentage, credit_limit_aed, outstanding_balance_aed, total_orders, total_spent_aed) VALUES (${q(c.id)}, ${q(c.name)}, ${q(c.email)}, ${q(c.phone)}, ${q(c.group)}, ${c.discountPercentage}, ${c.creditLimitAED || 0}, ${c.outstandingBalanceAED || 0}, ${c.totalOrders}, ${c.totalSpentAED}) ON DUPLICATE KEY UPDATE name=VALUES(name);\n`;
  });

  return sql;
}

function q(str: string): string {
  if (!str) return "''";
  return `'${str.replace(/'/g, "''")}'`;
}
