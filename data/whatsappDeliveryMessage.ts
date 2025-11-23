export const whatsappDeliveryMessage = `Hey {{name}}! 👋

Thank you for purchasing the DM Automation Starter Kit! 🎉

Your resources are ready:

📥 Download Link: {{downloadLink}}

What's inside:
✅ 50 Professional DM Templates
✅ Flow Template Generator Tool
✅ Complete PDF Guide
✅ Notion-Style Resources

Start automating your Instagram DMs today and never miss a lead again!

Need help? Just reply to this message - we're here to support you.

Happy automating! 🚀

- Namma Group Buy Team`;

export const getWhatsAppMessage = (name: string, downloadLink: string = "https://yoursite.com/download") => {
  return whatsappDeliveryMessage
    .replace(/\{\{name\}\}/g, name)
    .replace(/\{\{downloadLink\}\}/g, downloadLink);
};

