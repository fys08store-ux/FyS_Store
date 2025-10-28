import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

// Cliente con service_role para operaciones sin restricciones
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function POST(request) {
  try {
    console.log('📤 Recibiendo petición de subida de imágenes...');

    // Obtener FormData
    const formData = await request.formData();
    const productId = formData.get('product_id');
    
    if (!productId) {
      return NextResponse.json(
        { error: 'product_id es requerido' }, 
        { status: 400 }
      );
    }

    const uploadedImages = [];
    const errors = [];

    // Obtener el número actual de imágenes para el sort_order
    const { data: existingImages } = await supabase
      .from('product_images')
      .select('sort_order')
      .eq('product_id', productId)
      .order('sort_order', { ascending: false })
      .limit(1);

    let currentSortOrder = existingImages?.[0]?.sort_order ?? -1;

    // Procesar cada imagen del FormData
    for (const [key, value] of formData.entries()) {
      if (key.startsWith('image') && value instanceof File) {
        try {
          // Generar nombre único para el archivo
          const timestamp = Date.now();
          const randomString = Math.random().toString(36).substring(2, 8);
          const fileExt = value.name.split('.').pop();
          const fileName = `${timestamp}-${randomString}.${fileExt}`;
          const filePath = `${productId}/${fileName}`;
          const fullPath = `product-images/${filePath}`; // Ruta completa con bucket

          // Convertir File a ArrayBuffer
          const arrayBuffer = await value.arrayBuffer();
          const buffer = new Uint8Array(arrayBuffer);

          // Subir a Supabase Storage
          const { data: uploadData, error: uploadError } = await supabase.storage
            .from('product-images')
            .upload(filePath, buffer, {
              contentType: value.type,
              upsert: false
            });

          if (uploadError) {
            errors.push({ file: value.name, error: uploadError.message });
            continue;
          }

          // Obtener URL pública
          const { data: { publicUrl } } = supabase.storage
            .from('product-images')
            .getPublicUrl(filePath);

          // Guardar referencia en la base de datos
          currentSortOrder++;
          const { data: imageRecord, error: dbError } = await supabase
            .from('product_images')
            .insert({
              product_id: productId,
              file_path: fullPath, // Usar ruta completa con bucket
              url: publicUrl,
              alt: value.name.replace(/\.[^/.]+$/, ''), // Nombre sin extensión
              sort_order: currentSortOrder
            })
            .select()
            .single();

          if (dbError) {
            errors.push({ file: value.name, error: dbError.message });
            // Intentar eliminar el archivo subido si falla el insert
            await supabase.storage.from('product-images').remove([filePath]);
            continue;
          }

          uploadedImages.push(imageRecord);
        } catch (error) {
          errors.push({ file: value.name, error: error.message });
        }
      }
    }

    return NextResponse.json({
      success: true,
      images: uploadedImages,
      errors: errors.length > 0 ? errors : undefined,
      message: `${uploadedImages.length} imagen(es) subidas correctamente`
    });

  } catch (error) {
    console.error('Error en upload-images:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor', details: error.message }, 
      { status: 500 }
    );
  }
}

// Endpoint para eliminar una imagen
export async function DELETE(request) {
  try {
    console.log('🗑️ Recibiendo petición de eliminación de imagen...');

    const { searchParams } = new URL(request.url);
    const imageId = searchParams.get('id');

    if (!imageId) {
      return NextResponse.json({ error: 'ID de imagen requerido' }, { status: 400 });
    }

    // Obtener la imagen para saber su file_path
    const { data: image, error: fetchError } = await supabase
      .from('product_images')
      .select('file_path')
      .eq('id', imageId)
      .single();

    if (fetchError || !image) {
      return NextResponse.json({ error: 'Imagen no encontrada' }, { status: 404 });
    }

    // Eliminar de Storage
    const { error: storageError } = await supabase.storage
      .from('product-images')
      .remove([image.file_path]);

    if (storageError) {
      console.error('Error eliminando de storage:', storageError);
    }

    // Eliminar de BD
    const { error: deleteError } = await supabase
      .from('product_images')
      .delete()
      .eq('id', imageId);

    if (deleteError) {
      return NextResponse.json({ error: deleteError.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Imagen eliminada' });

  } catch (error) {
    console.error('Error en DELETE:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

