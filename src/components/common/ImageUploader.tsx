'use client';

import { useState, useEffect } from 'react';
import {
  type Control,
  Controller,
  type FieldErrors,
  type FieldValues
} from 'react-hook-form';
import { Upload, Image, Modal } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { FiUploadCloud } from 'react-icons/fi';
import Button from '../ui/Button';

interface ImageItem {
  url: string;
  id: string;
  file?: File; // Add file reference
  isExisting?: boolean; // Track if it's an existing file
}

interface ImageUploaderProps {
  name: string;
  control: Control | FieldValues;
  label?: string;
  isOpen?: boolean;
  rules?: object;
  errors?: FieldErrors;
  multiple?: boolean;
  defaultValue?: ImageItem[];
  editable?: boolean;
  video?: boolean;
  onRemove?: (removedIds: string[]) => void;
}

const ImageUploader = ({
  name,
  control,
  label = 'files',
  isOpen,
  rules = {},
  errors,
  multiple = false,
  defaultValue = [],
  editable,
  video,
  onRemove
}: ImageUploaderProps) => {
  const [previews, setPreviews] = useState<ImageItem[]>(
    Array.isArray(defaultValue) ? defaultValue : []
  );
  const [removedIds, setRemovedIds] = useState<string[]>([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [currentPreview, setCurrentPreview] = useState<string | null>(null);

  const { t } = useTranslation();

  useEffect(() => {
    if (!isOpen) {
      setPreviews((prev) => {
        const newPreviews = Array.isArray(defaultValue)
          ? defaultValue.map((item) => ({ ...item, isExisting: true }))
          : [];
        return JSON.stringify(prev) === JSON.stringify(newPreviews)
          ? prev
          : newPreviews;
      });
    }
  }, [isOpen, defaultValue]);

  // Notify parent component when images are removed
  useEffect(() => {
    if (removedIds.length > 0 && onRemove) {
      onRemove(removedIds);
    }
  }, [removedIds, onRemove]);

  const fileList = previews.map((preview, index) => ({
    uid: preview.id || String(index),
    name: `file-${index + 1}`,
    url: preview.url
  }));

  const handlePreview = (file: FieldValues) => {
    let src = file.url || (file.preview as string);
    const fileName = file.name || '';
    const fileType = file.type || '';

    // Check if it's a PDF or DOCX file
    const isPDF =
      fileType === 'application/pdf' || fileName.toLowerCase().endsWith('.pdf');
    const isDOCX =
      fileType ===
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      fileType === 'application/msword' ||
      fileName.toLowerCase().endsWith('.docx') ||
      fileName.toLowerCase().endsWith('.doc');

    if (isPDF || isDOCX) {
      if (!src && file.originFileObj) {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj);
        reader.onload = () => {
          src = reader.result as string;
          setCurrentPreview(src);
          setPreviewVisible(true);
        };
      } else {
        setCurrentPreview(src);
        setPreviewVisible(true);
      }
    } else {
      // Existing logic for images/videos
      if (!src && file.originFileObj) {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj);
        reader.onload = () => {
          src = reader.result as string;
          setCurrentPreview(src);
          setPreviewVisible(true);
        };
      } else {
        setCurrentPreview(src);
        setPreviewVisible(true);
      }
    }
  };

  const generateTempId = () =>
    `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="image-upload-form">
      <label className="upload-label font-semibold px-1">
        {t(`uploader.${label}`)}
      </label>
      <Controller
        name={name}
        control={control as Control<FieldValues>}
        rules={rules}
        render={({ field }) => (
          <div className="flex items-center flex-wrap gap-4 !mt-1">
            <div className="img space-y-1 flex-grow w-full">
              <Upload
                listType="picture"
                showUploadList={true}
                defaultFileList={fileList}
                accept={
                  video
                    ? 'video/*'
                    : 'image/png, image/jpeg, image/jpg, image/webp, application/pdf, application/vnd.openxmlformats-officedocument.wordprocessingml.document, application/msword'
                }
                maxCount={multiple ? undefined : 1}
                multiple={multiple}
                beforeUpload={(_, fileList) => {
                  const newFiles: File[] = [];
                  const newPreviews: ImageItem[] = [];

                  fileList.forEach((file) => {
                    if (!multiple) {
                      const singleFile = fileList[0];
                      const reader = new FileReader();
                      reader.onload = () => {
                        const newPreview: ImageItem = {
                          url: reader.result as string,
                          id: generateTempId(),
                          file: singleFile,
                          isExisting: false
                        };
                        setPreviews([newPreview]);
                        field.onChange({
                          files: [singleFile],
                          previews: [newPreview],
                          removedIds: removedIds
                        });
                      };
                      reader.readAsDataURL(singleFile);
                    } else {
                      const reader = new FileReader();
                      reader.onload = () => {
                        const newPreview: ImageItem = {
                          url: reader.result as string,
                          id: generateTempId(),
                          file: file,
                          isExisting: false
                        };
                        newPreviews.push(newPreview);
                        setPreviews((prev) =>
                          editable
                            ? [...newPreviews]
                            : [...prev, ...newPreviews]
                        );
                      };
                      reader.readAsDataURL(file);
                      newFiles.push(file);
                    }
                  });

                  if (multiple) {
                    field.onChange({
                      files: editable
                        ? [...newFiles]
                        : [...(field.value?.files || []), ...newFiles],
                      previews: editable
                        ? [...newPreviews]
                        : [...previews, ...newPreviews],
                      removedIds: removedIds
                    });
                  }

                  return false;
                }}
                onPreview={handlePreview}
                onRemove={(file) => {
                  const removedPreview = previews.find(
                    (preview) => preview.url === file.url
                  );

                  if (
                    removedPreview &&
                    removedPreview.id &&
                    !String(removedPreview.id).startsWith('temp_')
                  ) {
                    setRemovedIds((prev) => [...prev, removedPreview.id]);
                  }

                  const newPreviews = previews.filter(
                    (preview) => preview.url !== file.url
                  );
                  setPreviews(newPreviews);

                  // Remove the corresponding file from the files array by matching the file reference
                  const currentFiles = field.value?.files || [];
                  const newFiles = currentFiles.filter(
                    (currentFile: FieldValues) => {
                      // If we have a file reference in the preview, match by that
                      if (removedPreview?.file) {
                        return currentFile !== removedPreview.file;
                      }
                      // Fallback: try to match by file properties
                      return !(
                        currentFile.name === file.name &&
                        currentFile.size === file.size
                      );
                    }
                  );

                  field.onChange({
                    files: newFiles,
                    previews: newPreviews,
                    removedIds:
                      removedPreview &&
                      removedPreview.id &&
                      !String(removedPreview.id).startsWith('temp_')
                        ? [...removedIds, removedPreview.id]
                        : removedIds
                  });
                }}
                className="custom-upload !bg-transparent flex-grow"
              >
                <div className="flex flex-col items-center gap-2">
                  <FiUploadCloud className="block text-2xl" />
                  <div className="upload-content">
                    <div>{t('uploader.title')}</div>
                  </div>
                  <Button
                    type="button"
                    title="uploadFile"
                    cx="!px-3 !py-1 !text-sm"
                  />
                </div>
              </Upload>
              {errors?.[name] && (
                <p className="text-red-500 text-sm">
                  {errors[name]?.message as string}
                </p>
              )}
            </div>

            {/* Preview Modal for Images, Videos, PDF, and DOCX */}
            {video && currentPreview ? (
              <Modal
                open={previewVisible}
                footer={null}
                onCancel={() => setPreviewVisible(false)}
                width={800}
              >
                <video
                  src={currentPreview}
                  controls
                  className="w-full h-auto"
                  autoPlay
                />
              </Modal>
            ) : currentPreview &&
              (currentPreview.includes('data:application/pdf') ||
                currentPreview.includes('.pdf')) ? (
              <Modal
                open={previewVisible}
                footer={null}
                onCancel={() => setPreviewVisible(false)}
                width={900}
                style={{ top: 20 }}
              >
                <iframe
                  src={currentPreview}
                  className="w-full h-[600px] border-0"
                  title="PDF Preview"
                />
              </Modal>
            ) : currentPreview &&
              (currentPreview.includes(
                'application/vnd.openxmlformats-officedocument'
              ) ||
                currentPreview.includes('application/msword') ||
                currentPreview.toLowerCase().includes('.docx') ||
                currentPreview.toLowerCase().includes('.doc')) ? (
              <Modal
                open={previewVisible}
                footer={null}
                onCancel={() => setPreviewVisible(false)}
                width={600}
              >
                <div className="text-center p-8">
                  <div className="text-6xl mb-4">📄</div>
                  <h3 className="text-lg font-semibold mb-2">
                    Document Preview
                  </h3>
                  <p className="text-gray-600 mb-4">
                    DOCX files cannot be previewed directly in the browser.
                  </p>
                  <Button
                    type="button"
                    title="Download to View"
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = currentPreview;
                      link.download = 'document.docx';
                      link.click();
                    }}
                  />
                </div>
              </Modal>
            ) : (
              <Image
                wrapperStyle={{ display: 'none' }}
                preview={{
                  visible: previewVisible,
                  onVisibleChange: (visible) => setPreviewVisible(visible),
                  afterOpenChange: (visible) =>
                    !visible && setCurrentPreview(null)
                }}
                src={(currentPreview as string) || '/placeholder.svg'}
              />
            )}

            {video &&
              previews &&
              previews.map((preview, index) => (
                <div
                  key={preview.id || index}
                  className="relative image-preview"
                >
                  <video
                    src={preview.url}
                    muted
                    controls
                    className="w-[160px] h-[80px] object-cover rounded-rounded"
                  />
                  {!editable && (
                    <button
                      type="button"
                      className="absolute -top-2 -right-2 size-6 bg-red-500 text-white rounded-full"
                      onClick={() => {
                        if (
                          preview.id &&
                          !String(preview.id).startsWith('temp_')
                        ) {
                          setRemovedIds((prev) => [...prev, preview.id]);
                        }

                        const newPreviews = previews.filter(
                          (_, i) => i !== index
                        );
                        setPreviews(newPreviews);

                        // Remove the corresponding file from the files array
                        const currentFiles = field.value?.files || [];
                        const newFiles = currentFiles.filter(
                          (currentFile: FieldValues) => {
                            // If we have a file reference in the preview, match by that
                            if (preview.file) {
                              return currentFile !== preview.file;
                            }
                            // Fallback: remove by index
                            return currentFiles.indexOf(currentFile) !== index;
                          }
                        );

                        field.onChange({
                          files: newFiles,
                          previews: newPreviews,
                          removedIds:
                            preview.id &&
                            !String(preview.id).startsWith('temp_')
                              ? [...removedIds, preview.id]
                              : removedIds
                        });
                      }}
                    >
                      <CloseOutlined />
                    </button>
                  )}
                </div>
              ))}
          </div>
        )}
      />
    </div>
  );
};

export default ImageUploader;
