USE supplychainx;

DELIMITER //

CREATE TRIGGER trg_low_inventory

AFTER INSERT ON inventory

FOR EACH ROW

BEGIN

    IF NEW.Inventory_Level < 100 THEN

        INSERT INTO inventory_alerts(
            product_id,
            inventory_level,
            alert_message
        )

        VALUES(
            NEW.Product_ID,
            NEW.Inventory_Level,
            'LOW INVENTORY ALERT'
        );

    END IF;

END //

DELIMITER ;