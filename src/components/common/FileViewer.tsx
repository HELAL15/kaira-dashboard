import { FieldValues } from 'react-hook-form';
import { FaDownload, FaRegFilePdf } from 'react-icons/fa';
import { Link } from 'react-router';

const FileViewer = ({ file }: FieldValues) => {
  const { file_name, file_size, file_url, url } = file || {};
  return (
    <>
      <div className="flex items-center justify-between gap-4 rounded-xl overflow-hidden bg-body">
        <div className="flex items-center gap-4">
          <i className="bg-secondary grid place-items-center text-white text-3xl p-4 ">
            <FaRegFilePdf />
          </i>
          <div className="">
            <p className="font-semibold">
              {file_name?.length > 10
                ? file_name?.slice(0, 15) + '...'
                : file_name}
            </p>
            <p className="text-secondary">{file_size}</p>
          </div>
        </div>
        <i className="text-2xl duration-300 hover:text-primary cursor-pointer px-6">
          <Link download={file_url || url} target="_blank" to={file_url || url}>
            <FaDownload />
          </Link>
        </i>
      </div>
    </>
  );
};

export default FileViewer;
