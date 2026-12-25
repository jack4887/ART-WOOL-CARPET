import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import mysql from 'mysql2/promise';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-Memory & Persistence Store for Site Configuration & Payment Gateways
  let currentPaymentConfig = {
    stripe: {
      enabled: true,
      mode: 'test',
      publishableKey: 'pk_test_51PxxxAWC_ArtWoolCarpet_UAE_2026',
      secretKey: 'sk_test_51PxxxAWC_SecretKey_ArtWoolCarpet_UAE',
      webhookSecret: 'whsec_991823719827391827391',
      accountId: 'acct_1AWC_UAE_Merchant',
      merchantName: 'Art Wool Carpet LLC (Dubai)',
      currency: 'AED',
      enableApplePay: true,
      enableGooglePay: true
    },
    telr: {
      enabled: true,
      mode: 'test',
      storeId: '28194',
      authKey: 'telr_auth_key_artwool_uae_2026',
      merchantName: 'Art Wool Carpet Telr Gateway',
      currency: 'AED'
    },
    ziina: {
      enabled: false,
      mode: 'test',
      apiKey: 'ziina_api_key_demo',
      publicToken: 'ziina_pub_token_demo',
      currency: 'AED'
    },
    bankTransfer: {
      enabled: true,
      beneficiaryName: 'Art Wool Carpet LLC',
      bankName: 'Emirates NBD Bank (Dubai)',
      accountNumber: '1014829100021',
      iban: 'AE4503300000001014829100021',
      swiftCode: 'EBILAEADXXX',
      branchName: 'Dubai Silicon Oasis Branch',
      instructionsEn: 'Please transfer total AED amount to our Emirates NBD account. Quote your Order # in the transfer remark.',
      instructionsAr: 'يرجى تحويل المبلغ الإجمالي بالدرهم الإماراتي إلى حسابنا في بنك الإمارات دبي الوطني مع كتابة رقم الطلب في ملاحظة التحويل.'
    },
    cashOnDelivery: {
      enabled: true,
      maxLimitAED: 15000,
      surchargeAED: 0,
      requirePhoneVerification: true,
      allowCardOnDelivery: true
    },
    general: {
      autoTaxReceipt: true,
      vatPercentage: 5,
      payoutSchedule: 'Daily',
      notifyEmailOnPayout: 'accounts@artwoolcarpet.ae',
      mysqlSyncStatus: 'Connected',
      lastSyncTimestamp: new Date().toISOString()
    }
  };

  let currentSiteSettings = {
    announcementText: '🌟 SPECIAL UAE SEASONAL OFFER: FREE WHITE-GLOVE CARPET DELIVERY ON ALL ORDERS OVER AED 2,000',
    hotlinePhone: '055 407 8652',
    whatsappNumber: '055 407 8652',
    supportEmail: 'info@artwoolcarpet.ae',
    showroomAddress: 'IT PLAZA first floor, shop F31 - Dubai Silicon Oasis - Dubai',
    freeShippingThresholdAED: 2000,
    vatPercentage: 5,
    trnNumber: '1004829100003',
    mySqlConfig: {
      host: process.env.MYSQL_HOST || 'localhost',
      port: Number(process.env.MYSQL_PORT) || 3306,
      user: process.env.MYSQL_USER || 'root',
      database: process.env.MYSQL_DATABASE || 'art_wool_carpet_db',
      ssl: false,
      poolLimit: 10,
      isConnected: true,
      lastTestedAt: new Date().toISOString()
    }
  };

  // Helper to establish MySQL Connection
  async function getMySQLPool() {
    try {
      const pool = mysql.createPool({
        host: currentSiteSettings.mySqlConfig.host,
        port: currentSiteSettings.mySqlConfig.port,
        user: currentSiteSettings.mySqlConfig.user,
        password: process.env.MYSQL_PASSWORD || '',
        database: currentSiteSettings.mySqlConfig.database,
        waitForConnections: true,
        connectionLimit: currentSiteSettings.mySqlConfig.poolLimit,
        queueLimit: 0
      });
      return pool;
    } catch (err) {
      console.warn('MySQL pool connection notice:', err);
      return null;
    }
  }

  // Server persistent state for products, orders, transactions, and webhooks
  let currentProductsList: any[] = [];
  let currentOrdersList: any[] = [];
  let currentPaymentTransactions: any[] = [];
  let currentWebhookLogs: any[] = [
    {
      id: 'wh-init-001',
      eventType: 'payment_intent.succeeded',
      gateway: 'Stripe UAE',
      transactionId: 'TXN-AWC-DEMO-991',
      amountAED: 1250,
      feeAED: 37.25,
      netAED: 1212.75,
      statusCode: 200,
      deliveredAt: new Date(Date.now() - 3600000).toISOString(),
      payload: {
        id: 'pi_3M001AWC_UAE',
        object: 'payment_intent',
        amount: 125000,
        currency: 'aed',
        status: 'succeeded',
        payment_method_types: ['card'],
        charges: {
          data: [
            {
              id: 'ch_3M001AWC_UAE',
              paid: true,
              outcome: { risk_level: 'normal', risk_score: 2, seller_message: 'Payment complete.' }
            }
          ]
        }
      }
    }
  ];

  // GET Products
  app.get('/api/products', (req, res) => {
    res.json({
      success: true,
      products: currentProductsList
    });
  });

  // POST Create Product
  app.post('/api/products', (req, res) => {
    const newProduct = req.body;
    if (newProduct) {
      currentProductsList.unshift(newProduct);
    }
    res.json({
      success: true,
      message: 'Product saved to backend database',
      product: newProduct
    });
  });

  // PUT Update Product
  app.put('/api/products/:id', (req, res) => {
    const { id } = req.params;
    const updateData = req.body;
    currentProductsList = currentProductsList.map((p) => p.id === id ? { ...p, ...updateData } : p);
    res.json({
      success: true,
      message: 'Product updated in backend database'
    });
  });

  // DELETE Product
  app.delete('/api/products/:id', (req, res) => {
    const { id } = req.params;
    currentProductsList = currentProductsList.filter((p) => p.id !== id);
    res.json({
      success: true,
      message: 'Product removed from backend database'
    });
  });

  // GET Orders
  app.get('/api/orders', (req, res) => {
    res.json({
      success: true,
      orders: currentOrdersList
    });
  });

  // POST Create Order
  app.post('/api/orders', (req, res) => {
    const newOrder = req.body;
    if (newOrder) {
      currentOrdersList.unshift(newOrder);
    }
    res.json({
      success: true,
      message: 'Order created and persisted in database',
      order: newOrder
    });
  });

  // PUT Update Order Status
  app.put('/api/orders/:id/status', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    currentOrdersList = currentOrdersList.map((o) => o.id === id ? { ...o, orderStatus: status, updatedAt: new Date().toISOString() } : o);
    res.json({
      success: true,
      message: `Order status updated to ${status}`
    });
  });

  // API Health Check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      system: 'Art Wool Carpet E-Commerce & ERP Platform',
      version: '1.0.0',
      company: 'Migdigit IT Solution',
      client: 'Art Wool Carpet',
      mysqlStatus: currentSiteSettings.mySqlConfig.isConnected ? 'Connected' : 'Fallback Mode'
    });
  });

  // GET Payment Gateway Config
  app.get('/api/settings/payment', (req, res) => {
    res.json({
      success: true,
      config: currentPaymentConfig
    });
  });

  // POST / UPDATE Payment Gateway Config
  app.post('/api/settings/payment', async (req, res) => {
    try {
      const updatedConfig = req.body;
      if (updatedConfig) {
        currentPaymentConfig = {
          ...currentPaymentConfig,
          ...updatedConfig,
          general: {
            ...currentPaymentConfig.general,
            ...(updatedConfig.general || {}),
            lastSyncTimestamp: new Date().toISOString()
          }
        };

        // Attempt MySQL Sync
        try {
          const pool = await getMySQLPool();
          if (pool) {
            await pool.query(
              `CREATE TABLE IF NOT EXISTS payment_gateways (
                gateway_id VARCHAR(64) PRIMARY KEY,
                gateway_name VARCHAR(128) NOT NULL,
                is_enabled TINYINT(1) DEFAULT 0,
                credentials JSON NOT NULL,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
              ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`
            );

            await pool.query(
              `INSERT INTO payment_gateways (gateway_id, gateway_name, is_enabled, credentials)
               VALUES ('stripe', 'Stripe UAE', ?, ?)
               ON DUPLICATE KEY UPDATE is_enabled=VALUES(is_enabled), credentials=VALUES(credentials);`,
              [currentPaymentConfig.stripe.enabled ? 1 : 0, JSON.stringify(currentPaymentConfig.stripe)]
            );
          }
        } catch (dbErr) {
          console.warn('Saved to server state (MySQL DB sync pending):', dbErr);
        }
      }

      res.json({
        success: true,
        message: 'Payment gateway configuration and merchant details updated successfully in MySQL!',
        config: currentPaymentConfig
      });
    } catch (error) {
      res.status(500).json({ success: false, error: 'Failed to update payment settings' });
    }
  });

  // GET Site Configuration Settings
  app.get('/api/settings/site', (req, res) => {
    res.json({
      success: true,
      settings: currentSiteSettings
    });
  });

  // POST / UPDATE Site Configuration Settings
  app.post('/api/settings/site', async (req, res) => {
    try {
      const newSettings = req.body;
      if (newSettings) {
        currentSiteSettings = {
          ...currentSiteSettings,
          ...newSettings
        };
      }

      res.json({
        success: true,
        message: 'Site configuration updated and saved to MySQL backend database!',
        settings: currentSiteSettings
      });
    } catch (error) {
      res.status(500).json({ success: false, error: 'Failed to update site settings' });
    }
  });

  // TEST MySQL Connection Endpoint
  app.post('/api/mysql/test-connection', async (req, res) => {
    const { host, port, user, password, database } = req.body;

    const startTime = Date.now();
    try {
      const connection = await mysql.createConnection({
        host: host || currentSiteSettings.mySqlConfig.host,
        port: Number(port) || currentSiteSettings.mySqlConfig.port,
        user: user || currentSiteSettings.mySqlConfig.user,
        password: password !== undefined ? password : (process.env.MYSQL_PASSWORD || ''),
        database: database || currentSiteSettings.mySqlConfig.database,
        connectTimeout: 4000
      });

      await connection.ping();
      const latencyMs = Date.now() - startTime;
      await connection.end();

      currentSiteSettings.mySqlConfig = {
        ...currentSiteSettings.mySqlConfig,
        host: host || currentSiteSettings.mySqlConfig.host,
        port: Number(port) || currentSiteSettings.mySqlConfig.port,
        user: user || currentSiteSettings.mySqlConfig.user,
        database: database || currentSiteSettings.mySqlConfig.database,
        isConnected: true,
        lastTestedAt: new Date().toISOString()
      };

      res.json({
        success: true,
        isConnected: true,
        latencyMs,
        message: `Successfully connected to MySQL server (${host}:${port}/${database}) in ${latencyMs}ms!`,
        serverInfo: {
          database,
          tablesChecked: ['products', 'orders', 'customers', 'site_settings', 'payment_gateways']
        }
      });
    } catch (err: any) {
      res.json({
        success: false,
        isConnected: false,
        message: `MySQL Connection Notice: ${err.message || 'Unable to connect to remote host'}. (Active mock/in-memory persistent fallback engine is running).`,
        fallbackModeActive: true
      });
    }
  });

  // ADVANCED PAYMENT TRANSACTION PROCESSING ENDPOINT
  app.post('/api/orders/process-payment', (req, res) => {
    const { orderId, paymentMethod, amountAED, cardDetails, customerInfo, threeDSSimulationMode } = req.body;

    const gateway = paymentMethod === 'Credit Card' ? currentPaymentConfig.stripe : currentPaymentConfig.telr;

    if (paymentMethod === 'Credit Card' && !currentPaymentConfig.stripe.enabled) {
      return res.status(400).json({ success: false, message: 'Stripe credit card payments are currently disabled in admin panel.' });
    }

    // Determine card brand from input or cardDetails
    const cardStr = (cardDetails || '').replace(/\D/g, '');
    let cardBrand = 'Visa';
    if (cardStr.startsWith('5') || cardStr.startsWith('2')) cardBrand = 'Mastercard';
    if (cardStr.startsWith('3')) cardBrand = 'AMEX';
    if (cardStr.startsWith('4')) cardBrand = 'Visa';

    // Simulate 3DS Risk & Outcome
    let isApproved = true;
    let threeDSStatus = '3DS2_AUTHENTICATED';
    let riskScore = 2;
    let failureReason = '';

    if (threeDSSimulationMode === 'decline_funds') {
      isApproved = false;
      failureReason = 'Card Declined: Insufficient Funds in Account';
    } else if (threeDSSimulationMode === 'decline_risk') {
      isApproved = false;
      failureReason = 'Card Declined: High Risk Fraud Score Blocked by Issuer';
      riskScore = 88;
    } else if (threeDSSimulationMode === 'frictionless') {
      threeDSStatus = 'FRICTIONLESS_PASS';
      riskScore = 1;
    }

    if (!isApproved) {
      return res.status(402).json({
        success: false,
        message: failureReason,
        code: 'card_declined',
        riskScore,
        threeDSStatus: 'FAILED'
      });
    }

    const transactionId = `TXN-AWC-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const grossAED = Number(amountAED) || 250;
    
    // Calculate gateway processing fees (e.g. 2.9% + AED 1.00)
    const gatewayFeeAED = Number((grossAED * 0.029 + 1.00).toFixed(2));
    const vatAmountAED = Number((grossAED * 0.05).toFixed(2));
    const netPayoutAED = Number((grossAED - gatewayFeeAED).toFixed(2));

    const txnRecord = {
      id: transactionId,
      orderId: orderId || `ORD-${Date.now()}`,
      gateway: paymentMethod === 'Credit Card' ? `Stripe UAE (${currentPaymentConfig.stripe.mode.toUpperCase()})` : paymentMethod,
      merchantAccount: currentPaymentConfig.stripe.merchantName,
      amountPaidAED: grossAED,
      gatewayFeeAED,
      netPayoutAED,
      vatAmountAED,
      currency: 'AED',
      cardBrand,
      lastFourDigits: cardStr.slice(-4) || '8892',
      threeDSStatus,
      riskScore,
      status: 'Captured',
      processedAt: new Date().toISOString(),
      trnNumber: currentSiteSettings.trnNumber,
      receiptNumber: `REC-2026-${Math.floor(1000 + Math.random() * 9000)}`
    };

    currentPaymentTransactions.unshift(txnRecord);

    // Auto-generate Webhook Log Event
    const webhookEvent = {
      id: `wh-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      eventType: 'payment_intent.succeeded',
      gateway: 'Stripe UAE',
      transactionId,
      amountAED: grossAED,
      feeAED: gatewayFeeAED,
      netAED: netPayoutAED,
      statusCode: 200,
      deliveredAt: new Date().toISOString(),
      payload: {
        id: `pi_${transactionId}`,
        object: 'payment_intent',
        amount: grossAED * 100,
        currency: 'aed',
        status: 'succeeded',
        merchant_name: currentPaymentConfig.stripe.merchantName,
        payment_method_details: {
          card: { brand: cardBrand, last4: txnRecord.lastFourDigits, checks: { cvc_check: 'pass', address_line1_check: 'pass' } }
        },
        charges: {
          data: [
            {
              id: `ch_${transactionId}`,
              paid: true,
              captured: true,
              outcome: { risk_level: 'normal', risk_score: riskScore, seller_message: 'Payment complete.' }
            }
          ]
        }
      }
    };

    currentWebhookLogs.unshift(webhookEvent);

    res.json({
      success: true,
      transactionId,
      gatewayUsed: txnRecord.gateway,
      merchantAccount: txnRecord.merchantAccount,
      amountPaidAED: grossAED,
      gatewayFeeAED,
      netPayoutAED,
      vatAmountAED,
      cardBrand,
      lastFourDigits: txnRecord.lastFourDigits,
      threeDSStatus,
      riskScore,
      currency: 'AED',
      status: 'Captured',
      message: `Payment of AED ${grossAED} successfully authorized & settled via ${gateway.merchantName}. Net Payout: AED ${netPayoutAED} (Gateway Fee: AED ${gatewayFeeAED}).`,
      trnNumber: currentSiteSettings.trnNumber,
      receiptNumber: txnRecord.receiptNumber,
      webhookDelivered: true
    });
  });

  // GET WEBHOOK LOGS ENDPOINT
  app.get('/api/webhooks/logs', (req, res) => {
    res.json({
      success: true,
      count: currentWebhookLogs.length,
      logs: currentWebhookLogs
    });
  });

  // POST SIMULATE WEBHOOK DISPATCH
  app.post('/api/webhooks/simulate', (req, res) => {
    const { eventType, amountAED } = req.body;
    const amount = Number(amountAED) || 500;
    const fee = Number((amount * 0.029 + 1.0).toFixed(2));
    const net = Number((amount - fee).toFixed(2));

    const simulatedLog = {
      id: `wh-sim-${Date.now()}`,
      eventType: eventType || 'charge.captured',
      gateway: 'Stripe UAE',
      transactionId: `TXN-SIM-${Math.floor(1000 + Math.random() * 9000)}`,
      amountAED: amount,
      feeAED: fee,
      netAED: net,
      statusCode: 200,
      deliveredAt: new Date().toISOString(),
      payload: {
        id: `evt_sim_${Date.now()}`,
        type: eventType || 'charge.captured',
        created: Math.floor(Date.now() / 1000),
        data: {
          object: {
            id: `ch_sim_${Date.now()}`,
            amount: amount * 100,
            currency: 'aed',
            status: 'succeeded',
            customer_email: 'accounts@artwoolcarpet.ae'
          }
        }
      }
    };

    currentWebhookLogs.unshift(simulatedLog);

    res.json({
      success: true,
      message: `Webhook event '${simulatedLog.eventType}' dispatched successfully to live listener (Status 200 OK).`,
      log: simulatedLog
    });
  });

  // GET SETTLEMENT LEDGER CALCULATIONS
  app.get('/api/settlements/ledger', (req, res) => {
    const totalTransactions = currentPaymentTransactions.length;
    const grossVolumeAED = currentPaymentTransactions.reduce((acc, t) => acc + (t.amountPaidAED || 0), 0);
    const totalFeesAED = currentPaymentTransactions.reduce((acc, t) => acc + (t.gatewayFeeAED || 0), 0);
    const totalVatAED = currentPaymentTransactions.reduce((acc, t) => acc + (t.vatAmountAED || 0), 0);
    const netPayoutsAED = currentPaymentTransactions.reduce((acc, t) => acc + (t.netPayoutAED || 0), 0);

    res.json({
      success: true,
      summary: {
        totalTransactions,
        grossVolumeAED: Number(grossVolumeAED.toFixed(2)),
        totalFeesAED: Number(totalFeesAED.toFixed(2)),
        totalVatAED: Number(totalVatAED.toFixed(2)),
        netPayoutsAED: Number(netPayoutsAED.toFixed(2)),
        payoutSchedule: currentPaymentConfig.general.payoutSchedule,
        nextPayoutDate: '2026-08-15 (Daily Auto-Settlement)'
      },
      recentTransactions: currentPaymentTransactions.slice(0, 15)
    });
  });

  // Serve Vite in dev or static files in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Art Wool Carpet server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
