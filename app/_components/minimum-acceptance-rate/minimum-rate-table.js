import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LoadingOverlay from '@/app/_components/loading-overlay';
import { getLeastApprovalReport } from '@/lib/actions';
import { toast, ToastContainer } from 'react-toastify';
import { signOut } from 'next-auth/react';
import Button from '@/app/_components/button';
import Pagination from '@/app/_components/Pagination';

const MinimumRateTable = ({ certificate_type }) => {
  const { t } = useTranslation(['translation']);
  const [universities, setUniversities] = useState(0);
  const [governorates, setGovernorates] = useState(0);
  const [loading, setLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(100);
  const [currentPage, setCurrentPage] = useState(1);
  const [refresh, setRefresh] = useState(false);
  const [filter, setFilter] = useState({
    year: '',
    major_code: '',
    certificate_type: certificate_type,
    limit: 100,
    offset: (currentPage - 1) * pageSize
  });
  const typeingTimeout = useRef(null);

  const getUniversities = async () => {
    setFilter(filter);
    let filters = '?';
    Object.keys(filter).map((item, index) => {
      if (filter[item] !== '' && String(filter[item]).trim() !== '') {
        if (index === 0) {
          filters += `${item}=${filter[item]}`;
        } else {
          filters += `&${item}=${filter[item]}`;
        }
      }
    });
    const response = await getLeastApprovalReport(filters);
    if (response === null) {
      toast.error(t('somethingWentWring'));
      setLoading(false);
    } else {
      const { status, responseBody } = response;
      if (status === 401) {
        signOut();
        return;
      }
      if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
        setLoading(false);
      } else if (status === 200) {
        setUniversities(responseBody.results.universities);
        setGovernorates(responseBody.results.governorate);
        setTotalCount(responseBody.count);
        setPageSize(100);
        setLoading(false);
      } else {
        toast.error(t('contactAdmin'));
        setLoading(false);
      }
    }
  };

  const handleSearch = (e, filterName) => {
    filter[filterName] = e.target.value;
    clearTimeout(typeingTimeout.current);
    typeingTimeout.current = setTimeout(() => {
      if (currentPage === 1) {
        setRefresh(pre => !pre);
      } else {
        setCurrentPage(1);
      }
    }, 500);
  };

  // const createBlob = async blob => {
  //   return await new Promise(resolve => {
  //     const url = window.URL.createObjectURL(blob);
  //     const link = document.createElement('a');
  //     link.href = url;
  //     link.download = 'Inquiry report.xlsx';
  //     document.body.appendChild(link);
  //     link.click();
  //     document.body.removeChild(link);
  //     window.URL.revokeObjectURL(url);
  //     resolve();
  //   });
  // };

  // const handleExportExcel = async () => {
  //   let filters = '?';
  //   Object.keys(filter).map((item, index) => {
  //     if (filter[item] !== '' && String(filter[item]).trim() !== '') {
  //       if (index === 0) {
  //         filters += `${item}=${filter[item]}`;
  //       } else {
  //         filters += `&${item}=${filter[item]}`;
  //       }
  //     }
  //   });
  //   setFilter(filter);
  //   const response = await exportExeclInquiryReport(filters, locale);
  //   if (response.status === 401) {
  //     signOut();
  //     return;
  //   } else if (response.status === 200) {
  //     await createBlob(response.blob);
  //     setLoading(false);
  //   } else {
  //     setLoading(false);
  //     toast.error(t('contactAdmin'));
  //   }
  // };

  useEffect(() => {
    setLoading(true);
    if (filter['year'] === '' && filter['year'].trim() === '') {
      const currentYear = new Date().getFullYear();
      filter['year'] = currentYear;
    }
    filter['offset'] = (currentPage - 1) * pageSize;
    getUniversities();
  }, [refresh, currentPage]);

  if (!universities || !governorates) {
    return <LoadingOverlay w={'160px'} h={'160px'} />;
  }

  return (
    <>
      {loading && <LoadingOverlay w="160px" h="160px" />}
      <div className="my-2 grid grid-cols-12 gap-2">
        <input
          type="search"
          placeholder={t('year')}
          className="border border-primary-darkGreen rounded-md p-2 w-full h-[42px] self-center col-start-1 col-span-5"
          onChange={e => {
            handleSearch(e, 'year');
          }}
        />
        <input
          type="search"
          placeholder={t('majorCode')}
          className="border border-primary-darkGreen rounded-md p-2 w-full h-[42px] self-center col-start-6 col-span-5"
          onChange={e => {
            handleSearch(e, 'major_code');
          }}
        />
        <Button
          className="flex justify-center items-center bg-primary-darkGreen min-w-24 text-white p-3 rounded-md h-[42px] hover:bg-primary-hoverDarkGreen col-start-11 col-span-2"
          onClick={() => {
            setLoading(true);
            // handleExportExcel();
          }}
        >
          {t('exportToExcel')}
        </Button>
      </div>
      <div className="w-full border border-gray-300 ">
        <ul className="flex bg-primary-darkGreen text-white border-b border-gray-300 sticky top-0 z-10">
          <li className="w-[24vw] text-center  border-r border-gray-300 break-words p-2">
            {t('majors')}
          </li>
          {governorates.map((value, index) => {
            return (
              <React.Fragment key={`column-${index}`}>
                <li className="flex-1 text-center border-r border-gray-300 break-words p-2">
                  {value.name}
                </li>
              </React.Fragment>
            );
          })}
        </ul>
        {universities.map((universityKey, index) => {
          return (
            <ul key={`un-${index}`} className="flex border-b border-gray-300">
              {Object.keys(universityKey).map((cell, cellIndex) => {
                return (
                  cell !== 'major_id' &&
                  cell !== 'university_name' &&
                  cell !== 'totalseats' &&
                  cell !== 'major_code' &&
                  cell !== 'least_accepted_score' && (
                    <li
                      key={`cell-${cellIndex}`}
                      className={`${
                        cellIndex === 1 ? 'w-[24vw]' : 'flex-1'
                      } relative border-r border-gray-300 break-words p-2 flex items-center`}
                    >
                      {cellIndex === 1 ? (
                        <ul>
                          <li>
                            {universityKey['university_name']} :{' '}
                            {universityKey[cell]}
                          </li>
                        </ul>
                      ) : (
                        <input
                          dir="ltr"
                          min="0"
                          max="1000"
                          type="number"
                          disabled
                          value={universityKey[cell] || ''}
                          key={`cell-${cellIndex}`}
                          className={`w-full h-full p-1 m-0 border-2 border-gray-300 no-arrows cursor-pointer ltr ${cellIndex === 15 ? ' cursor-not-allowed bg-secondary-gray border-gray-400' : ''} disabled:border-2 disabled:border-gray-400 disabled:cursor-not-allowed disabled:bg-secondary-gray`}
                        />
                      )}
                    </li>
                  )
                );
              })}
            </ul>
          );
        })}
        <Pagination
          totalCount={totalCount}
          pageSize={pageSize}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      </div>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
};

export default MinimumRateTable;
