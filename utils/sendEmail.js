import nodemailer from 'nodemailer';

const sendEmail = async (applicationDetails) => {
    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        secure: false, // use 'true' for port 465
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    // New styled HTML for the email body
    const mailOptions = {
        from: `New Application <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_TO,
        subject: 'New Job Application Submitted!',
        html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 20px auto; border: 1px solid #ddd; border-radius: 10px; padding: 20px;">
            <h1 style="color: #444; text-align: center; border-bottom: 2px solid #eee; padding-bottom: 10px;">New Job Application Received</h1>
            
            <h2 style="color: #555; font-size: 18px; border-bottom: 1px solid #eee; padding-bottom: 5px; margin-top: 30px;">Personal Information</h2>
            <table style="width: 100%; border-collapse: collapse;">
                <tr>
                    <td style="padding: 8px; font-weight: bold; color: #666; width: 40%;">Mobile Number:</td>
                    <td style="padding: 8px;">${applicationDetails.mobile || 'N/A'}</td>
                </tr>
                <tr>
                    <td style="padding: 8px; font-weight: bold; color: #666;">Date of Birth:</td>
                    <td style="padding: 8px;">${new Date(applicationDetails.dateOfBirth).toLocaleDateString() || 'N/A'}</td>
                </tr>
                <tr>
                    <td style="padding: 8px; font-weight: bold; color: #666;">PAN Number:</td>
                    <td style="padding: 8px;">${applicationDetails.panNumber || 'N/A'}</td>
                </tr>
                <tr>
                    <td style="padding: 8px; font-weight: bold; color: #666;">Gender:</td>
                    <td style="padding: 8px;">${applicationDetails.gender || 'N/A'}</td>
                </tr>
            </table>

            <h2 style="color: #555; font-size: 18px; border-bottom: 1px solid #eee; padding-bottom: 5px; margin-top: 30px;">Professional Details</h2>
            <table style="width: 100%; border-collapse: collapse;">
                <tr>
                    <td style="padding: 8px; font-weight: bold; color: #666;">Skills:</td>
                    <td style="padding: 8px;">${applicationDetails.skills || 'N/A'}</td>
                </tr>
                <tr>
                    <td style="padding: 8px; font-weight: bold; color: #666;">Total Experience:</td>
                    <td style="padding: 8px;">${applicationDetails.totalExperience} years</td>
                </tr>
                <tr>
                    <td style="padding: 8px; font-weight: bold; color: #666;">Current Employer:</td>
                    <td style="padding: 8px;">${applicationDetails.currentEmployer || 'N/A'}</td>
                </tr>
                 <tr>
                    <td style="padding: 8px; font-weight: bold; color: #666;">Current CTC:</td>
                    <td style="padding: 8px;">${applicationDetails.currentCTC || 'N/A'}</td>
                </tr>
                <tr>
                    <td style="padding: 8px; font-weight: bold; color: #666;">Notice Period:</td>
                    <td style="padding: 8px;">${applicationDetails.noticePeriod} days</td>
                </tr>
            </table>

            <h2 style="color: #555; font-size: 18px; border-bottom: 1px solid #eee; padding-bottom: 5px; margin-top: 30px;">Preferences</h2>
            <table style="width: 100%; border-collapse: collapse;">
                 <tr>
                    <td style="padding: 8px; font-weight: bold; color: #666;">Preferred Work Location:</td>
                    <td style="padding: 8px;">${applicationDetails.preferredWorkLocation || 'N/A'}</td>
                </tr>
                <tr>
                    <td style="padding: 8px; font-weight: bold; color: #666;">Preferred Interview City:</td>
                    <td style="padding: 8px;">${applicationDetails.preferredInterviewCity || 'N/A'}</td>
                </tr>
            </table>
            
            <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0;">
            <p style="text-align: center; font-size: 12px; color: #999;">The applicant's photo and resume have been saved to the server and can be accessed via the admin dashboard.</p>
        </div>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log('Confirmation email sent successfully.');
    } catch (error) {
        console.error('Error sending email:', error);
    }
};

export default sendEmail;