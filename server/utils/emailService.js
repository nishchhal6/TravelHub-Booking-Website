const nodemailer = require("nodemailer");

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Send booking confirmation email
const sendBookingConfirmation = async (booking) => {
  try {
    const { user, travel, bookingId, passengers, pricing, travelDate } =
      booking;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: `Booking Confirmation - ${bookingId}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #ff6b35, #f7931e); padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">TravelHub</h1>
            <p style="color: white; margin: 5px 0;">Booking Confirmation</p>
          </div>
          
          <div style="padding: 20px; background: #f9f9f9;">
            <h2 style="color: #333;">Hello ${user.name}!</h2>
            <p>Your booking has been confirmed. Here are your travel details:</p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #ff6b35; margin-top: 0;">Booking Details</h3>
              <p><strong>Booking ID:</strong> ${bookingId}</p>
              <p><strong>Travel Type:</strong> ${travel.type.toUpperCase()}</p>
              <p><strong>Company:</strong> ${travel.company}</p>
              <p><strong>Route:</strong> ${travel.from.city} → ${
        travel.to.city
      }</p>
              <p><strong>Date:</strong> ${new Date(
                travelDate
              ).toLocaleDateString()}</p>
              <p><strong>Departure:</strong> ${travel.departure.time}</p>
              <p><strong>Arrival:</strong> ${travel.arrival.time}</p>
              <p><strong>Passengers:</strong> ${passengers.length}</p>
              <p><strong>Total Amount:</strong> ₹${pricing.totalPrice.toLocaleString()}</p>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #ff6b35; margin-top: 0;">Passenger Details</h3>
              ${passengers
                .map(
                  (passenger, index) => `
                <p><strong>Passenger ${index + 1}:</strong> ${
                    passenger.name
                  } (${passenger.age} years, ${passenger.gender})</p>
              `
                )
                .join("")}
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <p style="color: #666;">Thank you for choosing TravelHub!</p>
              <p style="color: #666;">Have a safe journey!</p>
            </div>
          </div>
          
          <div style="background: #333; color: white; padding: 20px; text-align: center;">
            <p style="margin: 0;">© 2024 TravelHub. All rights reserved.</p>
            <p style="margin: 5px 0;">Need help? Contact us at support@travelhub.com</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("Booking confirmation email sent successfully");
  } catch (error) {
    console.error("Email sending error:", error);
    throw error;
  }
};

// Send cancellation email
const sendCancellationEmail = async (booking) => {
  try {
    const { user, bookingId, cancellation } = booking;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: `Booking Cancelled - ${bookingId}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #ff6b35, #f7931e); padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">TravelHub</h1>
            <p style="color: white; margin: 5px 0;">Booking Cancellation</p>
          </div>
          
          <div style="padding: 20px; background: #f9f9f9;">
            <h2 style="color: #333;">Hello ${user.name}!</h2>
            <p>Your booking has been cancelled as requested.</p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #ff6b35; margin-top: 0;">Cancellation Details</h3>
              <p><strong>Booking ID:</strong> ${bookingId}</p>
              <p><strong>Cancelled On:</strong> ${new Date(
                cancellation.cancelledAt
              ).toLocaleDateString()}</p>
              <p><strong>Refund Amount:</strong> ₹${cancellation.refundAmount.toLocaleString()}</p>
              <p><strong>Refund Status:</strong> ${
                cancellation.refundStatus
              }</p>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <p style="color: #666;">Your refund will be processed within 5-7 business days.</p>
            </div>
          </div>
          
          <div style="background: #333; color: white; padding: 20px; text-align: center;">
            <p style="margin: 0;">© 2024 TravelHub. All rights reserved.</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("Cancellation email sent successfully");
  } catch (error) {
    console.error("Email sending error:", error);
    throw error;
  }
};

module.exports = {
  sendBookingConfirmation,
  sendCancellationEmail,
};
