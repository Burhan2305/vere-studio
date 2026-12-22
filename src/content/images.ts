/**
 * Photography: Unsplash (free licence). Every id below was checked to resolve.
 * Photos are lifestyle imagery used as stand-ins for a real brand's campaign shoot.
 */
export type Img = { id: string; alt: string };

const i = (id: string, alt: string): Img => ({ id, alt });

export const img = {
  // Hero & editorial
  heroMain: i("1662532577856-e8ee8b138a8b", "Woman with braided hair in a red outfit against a clear sky"),
  heroSide: i("1653152707179-125e4e184a0b", "Woman in a green dress holding an apple"),
  editorialA: i("1700150624576-c6c0641e54fe", "Woman seated on a stool, posing"),
  editorialB: i("1653040321630-698cfc09254e", "Woman standing against a wall"),
  editorialC: i("1557022971-b3b7462cd090", "Woman wearing a red dress"),
  editorialD: i("1571513800374-df1bbe650e56", "Woman holding a dried flower"),
  lookbookA: i("1782786398508-69ec9917eb27", "Woman in a long brown dress on a grassy hillside"),
  lookbookB: i("1766365350485-72904d0529a7", "Woman in a white dress on rocks by the ocean"),
  lookbookC: i("1675029865483-31f84044faae", "Woman in a long dress on a set of stairs"),
  boutique: i("1618244965061-1d27b208d6e8", "Woman in a brown coat beside a black wooden door"),

  // Cinematic campaign (architectural)
  campaignHero: i("1664515226058-03952a19bd76", "Model in a tailored orange suit leaning against a mirrored architectural wall"),
  campaignWhite: i("1496865534669-25ec2a3a0fd3", "Lone figure before a sculpted white building under a pale sky"),
  campaignHall: i("1581774200465-d4b1d9487a70", "Woman in a red coat standing in a warmly lit corridor"),
  campaignArch: i("1747339663989-f7918f19ebce", "Woman in red walking through a sunlit stone archway"),
  campaignCoat: i("1491433680626-cdd7c6f385df", "Woman in a long maroon coat against a concrete wall"),
  coordCream: i("1773859095306-12533b728ea9", "Woman in a cream co-ord suit in a parking garage"),
  coordYellow: i("1773859095424-a43c7f684f61", "Woman in a light yellow suit holding sunglasses"),
  coordSable: i("1653317355533-e3fef872a59c", "Woman in a beige co-ord leaning against a wall"),

  // Fabric & detail
  silk: i("1619043518800-7f14be467dca", "Soft folds of white silk"),
  satin: i("1606259457945-67dc66271ee6", "Cream satin with smooth highlights"),
  drape: i("1606259458027-54d2a728b6ab", "Draped white silk fabric folds"),
  linen: i("1764437835706-ba9d63250bd2", "Textured beige linen"),
  rouge: i("1518893063132-36e46dbe2428", "Red textile"),

  // Collections
  catDress: i("1562349486-3355f0c8cefa", "Woman wearing a red three-quarter-sleeve dress"),
  catEastern: i("1733470381436-bb5a2a441708", "Woman in a periwinkle embroidered suit before a floral arch"),
  catBridal: i("1721324807083-e9ddaa99310e", "Bride in a red and gold bridal outfit"),
  suitCrimson: i("1733470381571-c3d082e68457", "Woman in a crimson embroidered three-piece suit"),
  suitButter: i("1733470324488-d0e10d014d80", "Woman in a buttercup festive suit before a floral arch"),
  suitVelvet: i("1704119142483-1269733bcedb", "Woman in a black velvet suit with an ivory shawl"),
  suitPlum: i("1705920824583-0e783235394d", "Woman in a plum chiffon suit"),
  bridalLehenga: i("1707576618343-26a1b377ca7a", "Bride in a crimson lehenga before a palace"),
  bridalTeal: i("1747847471528-7b95ea7a4c39", "Bride in a peacock-teal bridal outfit"),
  bridalPeach: i("1721324807072-784ab8ddf166", "Bride in a peach and copper bridal outfit"),
  catWestern: i("1571513722275-4b41940f54b8", "Woman wearing a white blazer"),
  catAccessory: i("1605733513597-a8f8341084e6", "Grey leather satchel with gold buckles"),
};

export function imgSrc(id: string, w: number, q = 78) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}
