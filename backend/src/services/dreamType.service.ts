import { EDreamType } from "../models/dreams.model";

export function ClassifyDream(text: string): { dream_type: EDreamType, danger_level: number } {
    let danger_level = 0;

    let dream_type: EDreamType = EDreamType.Abstracto;
    if (text.trim() != "") {
        const keywords = {
            pesadilla: ['caída', 'muerte', 'fuego', 'monstruo', 'oscuro'],
            feliz: ['volar', 'sol', 'amor', 'risa', 'jardín'],
            lúcido: ['control', 'consciente', 'saber que sueño'],
            abstracto: ['extraño', 'confuso', 'sin sentido', 'fragmentado'],
        };
        keywords.pesadilla.forEach(word => {
            if (text.includes(word)) danger_level += 25;

        });
        keywords.feliz.forEach(word => {
            if (text.includes(word)) danger_level -= 20;

        });
        if (danger_level > 60) {
            dream_type = EDreamType.Pesadilla

        } else if (danger_level <= 0) {
            dream_type = EDreamType.Feliz
        }
        else if (text.includes("control") || text.includes("conciente")) {
            dream_type = EDreamType.Lúcido;
        }
    }
    danger_level = Math.min(Math.max(danger_level, 0), 100)
    console.log({ dream_type, danger_level });
    return { dream_type, danger_level };
}