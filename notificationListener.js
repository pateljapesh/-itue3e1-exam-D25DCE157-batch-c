const parcelEvents = require('../events/parcelEvents');

parcelEvents.on('parcel-booked', ({ trackingId, destinationCity, customerEmail }) => {
  (async () => {
    try {
      console.log(`[NOTIFY] start | ${new Date().toISOString()} | Tracking: ${trackingId} | Dest: ${destinationCity} | Email: ${customerEmail}`);

      // Simulate 2-second SMS notification delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log(`[NOTIFY] done  | ${new Date().toISOString()} | SMS sent for ${trackingId}`);
    } catch (error) {
      console.error(`[NOTIFY] error | ${new Date().toISOString()} | Failed for ${trackingId}:`, error.message);
    }
  })();
});