USE supplychainx;

CREATE TABLE inventory_alerts (

    alert_id INT AUTO_INCREMENT PRIMARY KEY,

    product_id VARCHAR(50),

    inventory_level INT,

    alert_message VARCHAR(255),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);