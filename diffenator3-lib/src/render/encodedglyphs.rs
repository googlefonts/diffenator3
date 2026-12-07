/// Find and represent differences between encoded glyphs in the fonts.
use std::fmt::Display;

use crate::dfont::DFont;
pub use crate::structs::{CmapDiff, EncodedGlyph};
pub use harfrust::Direction;

impl From<char> for EncodedGlyph {
    fn from(c: char) -> Self {
        EncodedGlyph {
            string: c.to_string(),
            name: unicode_names2::name(c).map(|s| s.to_string()),
        }
    }
}

impl From<u32> for EncodedGlyph {
    fn from(c: u32) -> Self {
        char::from_u32(c).unwrap().into()
    }
}

impl Display for EncodedGlyph {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(
            f,
            "{} (U+{:04X})",
            self.string,
            self.string.chars().next().unwrap() as u32
        )?;
        if let Some(name) = &self.name {
            write!(f, " {}", name)
        } else {
            Ok(())
        }
    }
}

impl CmapDiff {
    pub fn is_some(&self) -> bool {
        !self.missing.is_empty() || !self.new.is_empty()
    }

    /// Compare the encoded codepoints from two fonts and return the differences
    pub fn new(font_a: &DFont, font_b: &DFont) -> Self {
        let cmap_a = &font_a.codepoints;
        let cmap_b = &font_b.codepoints;
        Self {
            missing: cmap_a.difference(cmap_b).map(|&x| x.into()).collect(),
            new: cmap_b.difference(cmap_a).map(|&x| x.into()).collect(),
        }
    }
}
