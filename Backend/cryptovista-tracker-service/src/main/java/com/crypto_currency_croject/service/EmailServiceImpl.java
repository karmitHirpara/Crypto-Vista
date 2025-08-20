package com.crypto_currency_croject.service;

import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.MailException;
import org.springframework.mail.MailSendException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.net.Socket;


@Service
public class EmailServiceImpl implements EmailService {


    @Autowired
    private JavaMailSender javaMailSender;

    @Override
    public void sendVerificationOTPEmail(String email, String otp) throws Exception {
        if (email == null || email.isEmpty()) {
            throw new IllegalArgumentException("Email address cannot be null or empty.");
        }

        String subject = "Verify OTP";
        String text = "<h3>Your Verification Code:</h3><p>" + otp + "</p>";

        try {
            MimeMessage mimeMessage = createEmail(email, subject, text, true);
            javaMailSender.send(mimeMessage);

        } catch (MailException e) {
            throw new MailSendException("Failed to send OTP email. Please try again later.");
        }
    }

    @Override
    public void sendWithdrawalMessage(float amount, String email) throws Exception {
        if (amount <= 0) {
            throw new IllegalArgumentException("Invalid withdrawal amount provided.");
        }
        if (email == null || email.isEmpty()) {
            throw new IllegalArgumentException("Email address cannot be null or empty.");
        }

        float convertedAmount = amount * 85;

        String subject = "Withdrawal Success Notification";
        String text = "Dear customer,<br><br>An amount of <b>" + convertedAmount +
                " Rs</b> has been successfully added to your bank account.<br><br>Thank you for banking with us.";

        MimeMessage mimeMessage = createEmail(email, subject, text, true);
        javaMailSender.send(mimeMessage);
        System.out.println("email send");
    }

    @Override
    public void sendEmailValidationOTP(String email, String otp) throws Exception {
        try {
            String text = "you otp is " + otp;
            MimeMessage message = createEmail(email, "Email-varification-otp", text, true);
            javaMailSender.send(message);
        }catch (Exception e){
            System.out.println("Error: "+ e.getStackTrace());
        }
    }

    private MimeMessage createEmail(String to, String subject, String text, boolean isHtml) throws Exception {
//        if(verifyEmail(to) == false){
//            throw new RuntimeException("email is not valid");
//        }
        MimeMessage mimeMessage = javaMailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(mimeMessage);
        helper.setTo(to);
        helper.setSubject(subject);
        helper.setText(text, isHtml);
        return mimeMessage;
    }
    public boolean verifyEmail(String email) {
        if(email.indexOf("@") == -1){
            throw new RuntimeException("email is not valid");
        }
        String domain = email.substring(email.indexOf("@") + 1);
        int smtpPort = 25; // Common SMTP port

        try {
            Socket socket = new Socket(domain, smtpPort);
             BufferedReader reader = new BufferedReader(new InputStreamReader(socket.getInputStream()));
             BufferedWriter writer = new BufferedWriter(new OutputStreamWriter(socket.getOutputStream()));

            // Read server response
            System.out.println("Server: " + reader.readLine());

            // Say HELO
            writer.write("HELO " + domain + "\r\n");
            writer.flush();
            System.out.println("HELO Response: " + reader.readLine());

            // MAIL FROM
            writer.write("MAIL FROM:<check@example.com>\r\n");
            writer.flush();
            System.out.println("MAIL FROM Response: " + reader.readLine());

            // RCPT TO (check if email exists)
            writer.write("RCPT TO:<" + email + ">\r\n");
            writer.flush();
            String response = reader.readLine();
            System.out.println("RCPT TO Response: " + response);

            // If the response contains "250", the email exists
            return response.contains("250");

        } catch (Exception e) {
            return false;
        }
    }

}

