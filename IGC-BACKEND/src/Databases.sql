CREATE DATABASE IF NOT EXISTS iwacu CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE iwacu;

-- =========================
-- USERS
-- =========================
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(190) UNIQUE,
  phone VARCHAR(30) UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('BUYER','SELLER','DELIVERY','ADMIN') NOT NULL DEFAULT 'BUYER',
  status ENUM('PENDING','ACTIVE','SUSPENDED') NOT NULL DEFAULT 'PENDING',
  phone_verified TINYINT(1) NOT NULL DEFAULT 0,
  email_verified TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE seller_profiles (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  shop_name VARCHAR(120) NOT NULL,
  shop_description TEXT,
  business_type ENUM('INDIVIDUAL','BUSINESS') NOT NULL DEFAULT 'INDIVIDUAL',
  business_reg_no VARCHAR(80),
  location_text VARCHAR(255),
  is_verified TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_seller_user (user_id),
  CONSTRAINT fk_seller_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE delivery_partners (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  partner_type ENUM('INDIVIDUAL','COMPANY') NOT NULL DEFAULT 'INDIVIDUAL',
  company_name VARCHAR(160),
  vehicle_type ENUM('BIKE','MOTORBIKE','CAR','VAN','TRUCK') DEFAULT 'MOTORBIKE',
  coverage_area VARCHAR(160),
  is_verified TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_delivery_user (user_id),
  CONSTRAINT fk_delivery_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =========================
-- CATEGORIES & PRODUCTS
-- =========================
CREATE TABLE categories (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(80) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  seller_user_id BIGINT NOT NULL,
  category_id BIGINT NOT NULL,
  title VARCHAR(160) NOT NULL,
  description TEXT,
  price DECIMAL(12,2) NOT NULL,
  currency VARCHAR(10) NOT NULL DEFAULT 'RWF',
  stock INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_products_category (category_id),
  INDEX idx_products_seller (seller_user_id),
  CONSTRAINT fk_products_seller FOREIGN KEY (seller_user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_products_category FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE product_images (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  product_id BIGINT NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  is_primary TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_images_product (product_id),
  CONSTRAINT fk_images_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- =========================
-- CART + FAVORITES + SAVED
-- =========================
CREATE TABLE carts (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_cart_user (user_id),
  CONSTRAINT fk_cart_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE cart_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  cart_id BIGINT NOT NULL,
  product_id BIGINT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_cart_product (cart_id, product_id),
  CONSTRAINT fk_cartitem_cart FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE,
  CONSTRAINT fk_cartitem_product FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE favorites (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  product_id BIGINT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_fav (user_id, product_id),
  CONSTRAINT fk_fav_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_fav_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE saved_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  product_id BIGINT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_saved (user_id, product_id),
  CONSTRAINT fk_saved_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_saved_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- =========================
-- PARENT ORDER (ONE CHECKOUT)
-- =========================
CREATE TABLE orders (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  buyer_user_id BIGINT NOT NULL,

  order_status ENUM(
    'PENDING_PAYMENT','PAID_HELD',
    'PARTIALLY_COMPLETED','COMPLETED',
    'CANCELLED','DISPUTED','REFUNDED'
  ) NOT NULL DEFAULT 'PENDING_PAYMENT',

  delivery_address TEXT,

  subtotal DECIMAL(12,2) NOT NULL DEFAULT 0,
  delivery_fee_total DECIMAL(12,2) NOT NULL DEFAULT 0,
  total_amount DECIMAL(12,2) NOT NULL DEFAULT 0,
  currency VARCHAR(10) NOT NULL DEFAULT 'RWF',

  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  INDEX idx_orders_buyer (buyer_user_id),
  CONSTRAINT fk_orders_buyer FOREIGN KEY (buyer_user_id) REFERENCES users(id)
);

-- =========================
-- SELLER ORDERS (SHIPMENTS) 1+ PER PARENT ORDER
-- =========================
CREATE TABLE seller_orders (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  order_id BIGINT NOT NULL,
  seller_user_id BIGINT NOT NULL,

  status ENUM(
    'PENDING_PAYMENT','PAID_HELD','PROCESSING','READY_FOR_PICKUP',
    'OUT_FOR_DELIVERY','DELIVERED_PENDING_CONFIRMATION','COMPLETED',
    'CANCELLED','DISPUTED','REFUNDED'
  ) NOT NULL DEFAULT 'PENDING_PAYMENT',

  delivery_method ENUM('IWACU_DELIVERY','SELF_PICKUP') NOT NULL,
  delivery_address TEXT,

  subtotal DECIMAL(12,2) NOT NULL DEFAULT 0,
  delivery_fee DECIMAL(12,2) NOT NULL DEFAULT 0,
  total_amount DECIMAL(12,2) NOT NULL DEFAULT 0,
  currency VARCHAR(10) NOT NULL DEFAULT 'RWF',

  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  INDEX idx_sellerorders_order (order_id),
  INDEX idx_sellerorders_seller (seller_user_id),

  CONSTRAINT fk_sellerorders_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  CONSTRAINT fk_sellerorders_seller FOREIGN KEY (seller_user_id) REFERENCES users(id)
);

CREATE TABLE seller_order_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  seller_order_id BIGINT NOT NULL,
  product_id BIGINT NOT NULL,
  title_snapshot VARCHAR(160) NOT NULL,
  price_snapshot DECIMAL(12,2) NOT NULL,
  quantity INT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  INDEX idx_soitems_sellerorder (seller_order_id),

  CONSTRAINT fk_soitems_sellerorder FOREIGN KEY (seller_order_id) REFERENCES seller_orders(id) ON DELETE CASCADE,
  CONSTRAINT fk_soitems_product FOREIGN KEY (product_id) REFERENCES products(id)
);

-- =========================
-- PAYMENT (ONE PAYMENT FOR WHOLE CHECKOUT)
-- =========================
CREATE TABLE payments (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  order_id BIGINT NOT NULL,
  method ENUM('MOMO','CARD','BANK') NOT NULL DEFAULT 'MOMO',
  status ENUM('HELD','RELEASED','REFUNDED','FAILED') NOT NULL DEFAULT 'HELD',
  amount DECIMAL(12,2) NOT NULL,
  currency VARCHAR(10) NOT NULL DEFAULT 'RWF',
  provider_ref VARCHAR(120),
  paid_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  UNIQUE KEY uq_payment_order (order_id),
  CONSTRAINT fk_payment_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- =========================
-- PAYOUTS (RELEASE MONEY PER SELLER ORDER)
-- =========================
CREATE TABLE payouts (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  seller_order_id BIGINT NOT NULL,
  seller_user_id BIGINT NOT NULL,

  status ENUM('PENDING','RELEASED','REFUNDED','CANCELLED') NOT NULL DEFAULT 'PENDING',

  gross_amount DECIMAL(12,2) NOT NULL,
  platform_fee DECIMAL(12,2) NOT NULL DEFAULT 0,
  net_amount DECIMAL(12,2) NOT NULL,

  released_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  UNIQUE KEY uq_payout_sellerorder (seller_order_id),

  CONSTRAINT fk_payout_sellerorder FOREIGN KEY (seller_order_id) REFERENCES seller_orders(id) ON DELETE CASCADE,
  CONSTRAINT fk_payout_seller FOREIGN KEY (seller_user_id) REFERENCES users(id)
);

-- =========================
-- DELIVERIES (PER SELLER ORDER)
-- =========================
CREATE TABLE deliveries (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  seller_order_id BIGINT NOT NULL,
  delivery_partner_id BIGINT,
  status ENUM('NOT_ASSIGNED','ASSIGNED','PICKED_UP','IN_TRANSIT','DELIVERED') NOT NULL DEFAULT 'NOT_ASSIGNED',
  proof_image_url VARCHAR(500),
  proof_note VARCHAR(255),
  delivered_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  UNIQUE KEY uq_delivery_sellerorder (seller_order_id),

  CONSTRAINT fk_delivery_sellerorder FOREIGN KEY (seller_order_id) REFERENCES seller_orders(id) ON DELETE CASCADE,
  CONSTRAINT fk_delivery_partner FOREIGN KEY (delivery_partner_id) REFERENCES delivery_partners(id)
);

-- =========================
-- REVIEWS (COMMENTS + RATINGS)
-- =========================
CREATE TABLE reviews (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  seller_order_id BIGINT NOT NULL,
  product_id BIGINT NOT NULL,
  buyer_user_id BIGINT NOT NULL,
  rating INT NOT NULL,
  comment TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  UNIQUE KEY uq_review (seller_order_id, product_id),

  CONSTRAINT fk_review_sellerorder FOREIGN KEY (seller_order_id) REFERENCES seller_orders(id) ON DELETE CASCADE,
  CONSTRAINT fk_review_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  CONSTRAINT fk_review_buyer FOREIGN KEY (buyer_user_id) REFERENCES users(id)
);

-- =========================
-- DISPUTES (PER SELLER ORDER)
-- =========================
CREATE TABLE disputes (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  seller_order_id BIGINT NOT NULL,
  opened_by ENUM('BUYER','SELLER') NOT NULL,
  reason ENUM('NOT_DELIVERED','DAMAGED','WRONG_ITEM','FRAUD','OTHER') NOT NULL,
  description TEXT,
  status ENUM('OPEN','UNDER_REVIEW','RESOLVED','REJECTED') NOT NULL DEFAULT 'OPEN',
  resolution ENUM('REFUND_BUYER','RELEASE_SELLER','PARTIAL_REFUND','NONE') DEFAULT 'NONE',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  UNIQUE KEY uq_dispute_sellerorder (seller_order_id),

  CONSTRAINT fk_dispute_sellerorder FOREIGN KEY (seller_order_id) REFERENCES seller_orders(id) ON DELETE CASCADE
);

-- =========================
-- CHAT (BUYER ↔ SELLER)
-- =========================
CREATE TABLE conversations (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,

  buyer_user_id BIGINT NOT NULL,
  seller_user_id BIGINT NOT NULL,

  -- optional links:
  product_id BIGINT NULL,       -- chat started from a product page
  seller_order_id BIGINT NULL,  -- chat tied to an order shipment (after purchase)

  status ENUM('OPEN','CLOSED','BLOCKED') NOT NULL DEFAULT 'OPEN',
  last_message_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  INDEX idx_conv_buyer (buyer_user_id),
  INDEX idx_conv_seller (seller_user_id),
  INDEX idx_conv_product (product_id),
  INDEX idx_conv_sellerorder (seller_order_id),

  CONSTRAINT fk_conv_buyer FOREIGN KEY (buyer_user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_conv_seller FOREIGN KEY (seller_user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_conv_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL,
  CONSTRAINT fk_conv_sellerorder FOREIGN KEY (seller_order_id) REFERENCES seller_orders(id) ON DELETE SET NULL,

  UNIQUE KEY uq_conv_unique (buyer_user_id, seller_user_id, product_id, seller_order_id)
);

CREATE TABLE messages (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  conversation_id BIGINT NOT NULL,

  sender_user_id BIGINT NOT NULL,
  message_type ENUM('TEXT','IMAGE') NOT NULL DEFAULT 'TEXT',
  body TEXT NULL,
  media_url VARCHAR(500) NULL,

  is_read TINYINT(1) NOT NULL DEFAULT 0,
  read_at TIMESTAMP NULL,

  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  INDEX idx_msg_conv (conversation_id),
  INDEX idx_msg_sender (sender_user_id),

  CONSTRAINT fk_msg_conv FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE,
  CONSTRAINT fk_msg_sender FOREIGN KEY (sender_user_id) REFERENCES users(id) ON DELETE CASCADE
);
