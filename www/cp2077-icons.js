const ICON_DIR = './icons/';
const DISTRICT_ICON_DIR = './districts/';

const DISTRICT_ICON_FILES = {
  'District_Icon_2077_Badlands':        'District_Icon_2077_Badlands.png',
  'District_Icon_2077_Badlands_North':  'District_Icon_2077_Badlands_North.png',
  'District_Icon_2077_Badlands_South':  'District_Icon_2077_Badlands_South.png',
  'District_Icon_2077_City_Center':     'District_Icon_2077_City_Center.png',
  'District_Icon_2077_Heywood':         'District_Icon_2077_Heywood.png',
  'District_Icon_2077_Pacifica':        'District_Icon_2077_Pacifica.png',
  'District_Icon_2077_Santo_Domingo':   'District_Icon_2077_Santo_Domingo.png',
  'District_Icon_2077_Watson':          'District_Icon_2077_Watson.png',
  'District_Icon_2077_Westbrook':       'District_Icon_2077_Westbrook.png',
};

const ICON_FILES = {
  'Mappin_NCPD_CP2077':              'Mappin_NCPD_CP2077.png',
  'Mappin_ApartmentForSale_CP2077':  'Mappin_ApartmentForSale_CP2077.png',
  'Mappin_Clothing_CP2077':          'Mappin_Clothing_CP2077.png',
  'Mappin_DropPoint_CP2077':         'Mappin_DropPoint_CP2077.png',
  'Mappin_Fixer_CP2077':             'Mappin_Fixer_CP2077.png',
  'Mappin_Food_CP2077':              'Mappin_Food_CP2077.png',
  'Mappin_Gig_CP2077':               'Mappin_Gig_CP2077.png',
  'Mappin_GunVendor_CP2077':         'Mappin_GunVendor_CP2077.png',
  'Mappin_JoyToy_CP2077':            'Mappin_JoyToy_CP2077.png',
  'Mappin_JunkVendor_CP2077':        'Mappin_JunkVendor_CP2077.png',
  'Mappin_Landmark_CP2077':          'Mappin_Landmark_CP2077.png',
  'Mappin_Medpoint_CP2077':          'Mappin_Medpoint_CP2077.png',
  'Mappin_Netrunner_CP2077':         'Mappin_Netrunner_CP2077.png',
  'Mappin_Ripperdoc_CP2077':         'Mappin_Ripperdoc_CP2077.png',
  'Mappin_SpecialDelivery_CP2077':   'Mappin_SpecialDelivery_CP2077.png',
  'Mappin_VehicleForSale_CP2077':    'Mappin_VehicleForSale_CP2077.png',
};

function loadImageSet(map, files, dir, pixelRatio) {
  return Promise.all(
    Object.entries(files).map(([key, file]) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          if (!map.hasImage(key)) {
            map.addImage(key, img, { pixelRatio });
          }
          resolve();
        };
        img.onerror = () => {
          console.warn(`[cp2077-icons] Failed to load: ${file}`);
          resolve();
        };
        img.src = dir + file;
      });
    })
  );
}

export async function loadCyberpunkIcons(map) {
  await Promise.all([
    loadImageSet(map, ICON_FILES, ICON_DIR, 2),
    loadImageSet(map, DISTRICT_ICON_FILES, DISTRICT_ICON_DIR, 1.5),
  ]);
}
