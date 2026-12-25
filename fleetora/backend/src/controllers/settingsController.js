import Setting from '../models/Setting.js';

export async function getOrCreateSettings() {
  let settings = await Setting.findOne({});
  if (!settings) {
    settings = await Setting.create({});
  }
  return settings;
}

export async function getSettings(_req, res, next) {
  try {
    const settings = await getOrCreateSettings();
    res.json({ settings });
  } catch (error) {
    next(error);
  }
}

export async function updateSettings(req, res, next) {
  try {
    const settings = await getOrCreateSettings();

    const updatableFields = [
      'businessName',
      'logo',
      'tagline',
      'contactNumber',
      'whatsappNumber',
      'email',
      'address',
      'mapEmbedUrl',
      'serviceAreas',
      'socialLinks',
      'websiteContent',
    ];

    updatableFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        settings[field] = req.body[field];
      }
    });

    await settings.save();
    res.json({ message: 'Website settings updated successfully', settings });
  } catch (error) {
    next(error);
  }
}
