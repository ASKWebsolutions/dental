import { Service } from '@/types';

type CuratedServiceDetails = Pick<
  Service,
  'title' | 'shortDescription' | 'description' | 'imagePath' | 'imageAlt' | 'bullets'
>;

/** Evidence-based, patient-facing copy and matching image descriptions for the service catalogue. */
export const curatedServiceDetails: Record<string, CuratedServiceDetails> = {
  'teeth-whitening': {
    title: 'Teeth Whitening',
    shortDescription:
      'Dentist-supervised bleaching may lighten the colour of natural teeth. A dental check helps determine whether whitening is suitable and which method to use.',
    description:
      'Professional whitening uses a bleaching gel supplied or applied under dental supervision. A dentist first checks the teeth and gums and discusses the expected change, possible sensitivity, and the available method. Take-home treatment may use custom-fitted trays worn for the period advised by the dentist. Whitening changes the colour of natural teeth; crowns, veneers, fillings, and dentures do not whiten in the same way. Results vary, and temporary sensitivity or gum irritation can occur.',
    imagePath: '/images/services/teeth-whitening.jpg',
    imageAlt: 'Patient smiling after a dental visit, illustrating professional teeth whitening',
    bullets: ['Dental check before treatment', 'Natural teeth only', 'Temporary sensitivity can occur'],
  },
  scaling: {
    title: 'Scaling',
    shortDescription:
      'A dentist or hygienist removes plaque and hardened tartar from tooth surfaces, including areas near the gumline that brushing cannot clear.',
    description:
      'Scaling is a professional cleaning that removes plaque and hardened deposits (tartar) from tooth surfaces. The clinician may use hand instruments or an ultrasonic scaler. If gum disease is present, cleaning below the gumline may be recommended as part of a separate treatment plan. The need and timing for cleaning depend on your oral health assessment rather than a fixed interval.',
    imagePath: '/images/services/scaling.jpg',
    imageAlt: 'Dental professional cleaning a patient’s teeth during a scaling visit',
    bullets: ['Removes hardened tartar', 'May include gumline cleaning', 'Frequency is based on assessment'],
  },
  polishing: {
    title: 'Polishing',
    shortDescription:
      'A finishing step that can remove some surface stain and residue after a professional cleaning; it does not bleach teeth.',
    description:
      'During polishing, a dental professional may use a rotating cup or brush with polishing paste to remove selected surface stains and residue. It is often performed with scaling when clinically appropriate. Polishing does not change the natural colour of teeth or replace bleaching, and it may not be recommended for every patient or every tooth surface.',
    imagePath: '/images/services/polishing.jpg',
    imageAlt: 'Dental professional demonstrating a polishing tool on a tooth model',
    bullets: ['Targets surface stain', 'Often paired with scaling', 'Not a whitening treatment'],
  },
  'teeth-whitening-bleaching-light': {
    title: 'Teeth Whitening (Bleaching Light)',
    shortDescription:
      'An in-office whitening option using dentist-supervised bleaching gel; some systems also use a light during treatment.',
    description:
      'In-office whitening is carried out under dental supervision with bleaching gel applied to the teeth; some systems use a light as part of their protocol. The dentist checks the teeth and gums, protects soft tissues as needed, and explains expected results and possible sensitivity before treatment. The exact method and number of visits depend on the product and individual circumstances. Whitening affects natural teeth and does not change the shade of existing crowns, veneers, or fillings.',
    imagePath: '/images/services/teeth-whitening-light.jpg',
    imageAlt: 'Dentist using a light during an in-office teeth whitening appointment',
    bullets: ['In-office dental supervision', 'Light use depends on the system', 'Temporary sensitivity can occur'],
  },
  filling: {
    title: 'Dental Filling',
    shortDescription:
      'A filling repairs a tooth affected by decay or damage. The dentist recommends a material based on the tooth and the size and position of the repair.',
    description:
      'A filling repairs a cavity or a small area of damaged tooth. The dentist removes decay where needed, prepares the tooth, and places a restorative material to rebuild its shape. Tooth-coloured composite is one option; the appropriate material depends on factors such as the cavity’s size and location, bite forces, and clinical findings. Your dentist can explain the available options and their maintenance needs.',
    imagePath: '/images/services/filling.jpg',
    imageAlt: 'Dentist treating a patient’s tooth during restorative dental care',
    bullets: ['Repairs a cavity or small defect', 'Composite is one material option', 'Choice depends on the tooth'],
  },
  'root-canal-treatment': {
    title: 'Root Canal Treatment',
    shortDescription:
      'Root canal treatment removes inflamed or infected tissue from inside a tooth, then cleans, fills, and seals the root canal space.',
    description:
      'Root canal treatment may be recommended when the pulp inside a tooth is inflamed or infected. With local anaesthetic, the dentist removes the affected pulp, cleans and shapes the canal space, then fills and seals it. The tooth needs a suitable final restoration; depending on how much tooth remains, this may include a crown. The number of visits and recovery vary by case, and follow-up care is important.',
    imagePath: '/images/services/root-canal-treatment.jpg',
    imageAlt: 'Tooth anatomy model showing the inner pulp treated during root canal care',
    bullets: ['Treats pulp infection or inflammation', 'Can help retain the tooth', 'A final restoration may be needed'],
  },
  'simple-extraction': {
    title: 'Simple Extraction',
    shortDescription:
      'A visible tooth may be removed with standard instruments under local anaesthetic when a dentist decides extraction is appropriate.',
    description:
      'A simple extraction is generally used when the tooth can be accessed above the gumline and removed without a surgical approach. After assessing the tooth and discussing alternatives, the dentist uses local anaesthetic and instruments to loosen and remove it. The reason for extraction and the recovery instructions depend on the individual case.',
    imagePath: '/images/services/simple-extraction.jpg',
    imageAlt: 'Dentist examining a patient’s tooth before a possible extraction',
    bullets: ['Used for accessible teeth', 'Local anaesthetic is commonly used', 'Aftercare is provided'],
  },
  'surgical-extraction': {
    title: 'Surgical Extraction',
    shortDescription:
      'A surgical approach may be needed when a tooth is broken, impacted, or cannot be reached for a routine extraction.',
    description:
      'A surgical extraction may be considered when a tooth is broken at or below the gumline, has not fully erupted, or cannot be removed using a routine approach. Depending on its position, the clinician may need to open the gum and may remove a small amount of bone or section the tooth. The plan, anaesthesia, and aftercare are discussed before treatment and depend on the tooth and patient.',
    imagePath: '/images/services/surgical-extraction.jpg',
    imageAlt: 'Oral surgery team working in a clinical setting',
    bullets: ['For teeth not easily accessible', 'May involve an incision', 'Recovery guidance is individual'],
  },
  'wisdom-tooth-extraction': {
    title: 'Wisdom Tooth Extraction',
    shortDescription:
      'Wisdom teeth are assessed for pain, infection, decay, or other problems; removal is considered when clinically indicated.',
    description:
      'Wisdom teeth are the last molars at the back of the mouth. If they are not causing problems, removal is not usually needed. If pain, infection, decay, or another issue is present, a dentist assesses the tooth and may use dental imaging to plan care. Removal may be routine or surgical depending on the tooth’s position; some cases are referred to a specialist. Your clinician will provide aftercare instructions.',
    imagePath: '/images/services/wisdom-tooth-extraction.jpg',
    imageAlt: 'Dental surgical team preparing for an oral surgery procedure',
    bullets: ['Removal is based on clinical need', 'Imaging may help plan care', 'Approach depends on tooth position'],
  },
  'dental-implants': {
    title: 'Dental Implants',
    shortDescription:
      'An implant placed in the jaw can support a replacement crown, bridge, or denture. Suitability and treatment time vary by patient.',
    description:
      'A dental implant is a fixture placed in the jawbone to support a replacement tooth or teeth. After placement, healing is needed for the implant to integrate with the bone before a final crown, bridge, or denture is attached; the timing varies and some cases use a different sequence. Assessment includes oral and general health, gums, bone, and treatment goals. Implants require ongoing cleaning and review, and no lifespan can be guaranteed.',
    imagePath: '/images/home/dental-implants.png',
    imageAlt: 'Dentist placing a dental implant during a surgical procedure',
    bullets: ['Supports a crown, bridge, or denture', 'Healing time varies', 'Requires ongoing oral care'],
  },
  'removable-denture': {
    title: 'Removable Denture',
    shortDescription:
      'A removable partial or full denture replaces missing teeth and is made to fit the mouth after a dental assessment.',
    description:
      'Dentures are removable appliances that replace missing teeth. A partial denture replaces some teeth; a full denture replaces all teeth in an arch. The dentist takes measurements or impressions so the appliance can be made to the mouth, then checks its fit and function. The mouth can change over time, so reviews, adjustments, or relining may be needed.',
    imagePath: '/images/services/removable-denture.jpg',
    imageAlt: 'Dental professional working with a removable denture on a model',
    bullets: ['Partial or full options', 'Made to the mouth', 'May need future adjustment'],
  },
  braces: {
    title: 'Braces',
    shortDescription:
      'Fixed braces use brackets and wires to move teeth over time. An orthodontic assessment determines the suitable plan and appliance.',
    description:
      'Fixed braces use brackets attached to the teeth and a wire to apply controlled pressure over time. They may be recommended to address tooth position or bite problems after an orthodontic assessment. Brackets can be metal or tooth-coloured, and treatment usually includes regular review appointments and guidance on cleaning around the appliance. The plan and duration depend on the individual case.',
    imagePath: '/images/services/braces.jpg',
    imageAlt: 'Close-up photograph of a patient wearing fixed metal braces',
    bullets: ['Fixed brackets and wire', 'Regular orthodontic reviews', 'Plan depends on assessment'],
  },
  'bridges-crown': {
    title: 'Crowns & Bridges',
    shortDescription:
      'A crown covers a tooth; a bridge replaces one or more missing teeth using support from nearby teeth or implants.',
    description:
      'A crown is a fixed cap that covers a tooth to restore its shape and protect it when it is damaged or weakened. A bridge is a fixed replacement for one or more missing teeth and is supported by neighbouring teeth or implants, depending on the design. These restorations are made to fit the mouth; preparation, material, and maintenance needs vary. Your dentist will explain the options and any effects on supporting teeth.',
    imagePath: '/images/services/bridges-crown.jpg',
    imageAlt: 'Dental crown and bridge restorations displayed on a tooth model',
    bullets: ['Crowns cover individual teeth', 'Bridges replace missing teeth', 'Design and material vary'],
  },
  'gum-disease-treatment': {
    title: 'Gum Disease Treatment',
    shortDescription:
      'Care is matched to gum health and may include oral-hygiene coaching, professional cleaning, or deeper cleaning below the gums.',
    description:
      'Gum disease ranges from early inflammation (gingivitis) to periodontitis affecting the tissues that support teeth. A dental professional examines the gums and recommends care based on its severity. This may include advice on brushing and cleaning between teeth, professional cleaning, or deeper cleaning below the gumline. More advanced cases may need specialist care or other treatment, with continued home care and follow-up important to management.',
    imagePath: '/images/services/gum-disease-treatment.jpg',
    imageAlt: 'Dentist checking a patient’s gums and teeth during an oral examination',
    bullets: ['Care depends on disease stage', 'May include below-gum cleaning', 'Home care and follow-up matter'],
  },
  'clear-aligners': {
    title: 'Clear Aligners',
    shortDescription:
      'A series of clear removable trays can move selected teeth when prescribed after an orthodontic assessment.',
    description:
      'Clear aligners are a series of custom-made, removable plastic trays designed to move teeth gradually. An orthodontic assessment determines whether aligners are suitable and maps the planned tooth movement. They are generally removed for eating and for cleaning teeth and the trays, and need to be worn as directed with regular professional reviews. Not every orthodontic problem can be treated with aligners.',
    imagePath: '/images/services/clear-aligners.jpg',
    imageAlt: 'Patient placing a clear removable orthodontic aligner over the teeth',
    bullets: ['Custom series of trays', 'Remove for meals and cleaning', 'Suitability varies by case'],
  },
  veneers: {
    title: 'Veneers',
    shortDescription:
      'Custom porcelain or composite facings cover the front of selected teeth. Veneers may require enamel removal and are not reversible.',
    description:
      'A veneer is a custom-made facing bonded to the front surface of a tooth. Porcelain and composite are common types, and veneers may be considered for concerns such as chips, discolouration, or tooth shape. Some veneers require enamel to be removed, making treatment irreversible. Any decay or gum disease should be assessed first. A dentist should discuss alternatives, maintenance, risks, and whether veneers are suitable for you.',
    imagePath: '/images/services/veneers.jpg',
    imageAlt: 'Dentist working closely on a patient’s front teeth during cosmetic dental care',
    bullets: ['Porcelain or composite options', 'Covers the front tooth surface', 'Enamel removal may be irreversible'],
  },
};

export function applyCuratedServiceDetails(service: Service): Service {
  const details = curatedServiceDetails[service.slug] ?? curatedServiceDetails[service.id];
  return details ? { ...service, ...details } : service;
}
