import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import PDFDocument from 'pdfkit';

async function fetchImageBuffer(src: string): Promise<Buffer> {
    const response = await fetch(src);
    if (!response.ok) {
        throw new Error(`Failed to fetch image: ${response.statusText}`);
    }
    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const doc = new PDFDocument({
      autoFirstPage: true,
      margins: {
        top: 50,
        bottom: 50,
        left: 50,
        right: 50
      }
    });

       // Register fonts
    doc.registerFont('Regular', path.join(process.cwd(), 'public', 'fonts', 'Mosvita-Regular.ttf'));
    doc.registerFont('Bold', path.join(process.cwd(), 'public', 'fonts', 'Mosvita-Bold.ttf'));
    doc.registerFont('Medium', path.join(process.cwd(), 'public', 'fonts', 'Mosvita-Medium.ttf'));

    const chunks: Buffer[] = [];

    doc.on('data', (chunk) => chunks.push(chunk));

    // Process content sequentially using for...of loop
    for (const block of data.content) {
      switch (block.type) {
        case 'paragraph':
          if (block.content) {
            const currentY = doc.y;  // Save current Y position
            block.content.forEach((textNode: any) => {
              if (textNode.marks) {
                const font = getDefaultFont(textNode.marks);
                const hasItalic = textNode.marks.some((mark: any) => mark.type === 'italic');
                const hasStrike = textNode.marks.some((mark:any) => mark.type === 'strike');

                doc
                  .font(font)
                  .fontSize(12)
                  .text(textNode.text, {
                    continued: false,  // End the text block
                    oblique: hasItalic,
                    strike: hasStrike
                  });
              } else {
                doc.font('Medium').fontSize(12).text(textNode.text, {
                  continued: false  // End the text block
                });
              }
            });
            doc.moveDown();
          }
          break;

        case 'image':
          if (block.attrs?.src) {
            try {
              // Add spacing before image
              doc.moveDown(1);
              
              const maxHeight = 500; // Maximum height for images
              
              // Check if we need a new page
              if (doc.y + maxHeight > doc.page.height - doc.page.margins.bottom) {
                doc.addPage();
                // Reset Y position to top margin on new page
                doc.y = doc.page.margins.top;
              }

              const imageBuffer = await fetchImageBuffer(block.attrs.src);
              
              // Calculate image dimensions
              const maxWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
              
              // Save the current Y position
              const imageStartY = doc.y;
              
              // Add the image with proper positioning
              doc.image(imageBuffer, {
                fit: [maxWidth, maxHeight],
                align: 'center'
              });
              
              // Calculate actual image height and add appropriate spacing
              const imageHeight = doc.y - imageStartY;
              
              // Ensure minimum spacing after image
              const minSpacingAfterImage = 30; // Adjust this value as needed
              doc.y = imageStartY + imageHeight + minSpacingAfterImage;
              
              // this is hack 
              //TODO: fix this or find a new solution for images
              doc.moveDown(15);
            } catch (error) {
              console.error('Error processing image:', error);
              doc.font('Regular').fontSize(10).text(`[Image loading failed: ${block.attrs.src}]`);
            }
          }
          break;

        case 'heading':
          const fontSize = block.attrs?.level ? 36 - (block.attrs.level - 1) * 4 : 20;
          block.content?.forEach((textNode: any) => {
            if (textNode.marks) {
              const font = getDefaultFont(textNode.marks);
              const hasItalic = textNode.marks.some((mark: any) => mark.type === 'italic');
              const hasStrike = textNode.marks.some((mark:any) => mark.type === 'strike');

              doc
                .font(font)
                .fontSize(fontSize)
                .text(textNode.text, {
                  continued: false,  // End the text block
                  oblique: hasItalic,
                  strike: hasStrike
                });
            } else {
              doc.font('Bold').fontSize(fontSize).text(textNode.text, {
                continued: false  // End the text block
              });
            }
          });
          doc.moveDown();
          break;

        case 'bulletList':
          block.content.forEach((listItem: any) => {
            listItem.content.forEach((paragraph: any) => {
              if (paragraph.content) {
                paragraph.content.forEach((textNode: any) => {
                  if (textNode.marks) {
                    const font = getDefaultFont(textNode.marks);
                    const hasItalic = textNode.marks.some((mark: any) => mark.type === 'italic');
                    const hasStrike = textNode.marks.some((mark:any) => mark.type === 'strike');
                    doc
                      .font(font)
                      .fontSize(12)
                      .text(`• ${textNode.text}`, {
                        oblique: hasItalic,
                        strike: hasStrike,
                      });
                  } else {
                    doc.font('Regular').fontSize(12).text(`• ${textNode.text}`, {
                      continued: false  // End the text block
                    });
                  }
                });
              }
            });
            doc.moveDown(0.5);
          });
          break;
      }
    }

    doc.end();

    const pdfBuffer = await new Promise<Buffer>((resolve) => {
      doc.on('end', () => {
        resolve(Buffer.concat(chunks));
      });
    });

    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="generated.pdf"',
      },
    });

  } catch (error) {
    console.error('PDF generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate PDF' },
      { status: 500 }
    );
  }
}

function getDefaultFont(marks: any[]): string {
  const hasBold = marks.some(mark => mark.type === 'bold');
  return hasBold ? 'Bold' : 'Regular';
}