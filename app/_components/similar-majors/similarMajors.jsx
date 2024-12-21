'use client';
import { MultipleContainers } from '@/app/_components/similar-majors/containers/MultipleContainers';
import { getSimilarMajorGroupsPerUniversityId, getMajors } from '@/lib/actions';
import { rectSortingStrategy } from '@dnd-kit/sortable';
import { signOut } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import LoadingOverlay from '@/app/_components/loading-overlay';

const SimilarMajors = ({ id }) => {
  const { t } = useTranslation(['translation']);
  const [items, setItems] = useState({});
  const [majorsMap, setMajorsMap] = useState({});
  const [loading, setLoading] = useState(true);

  const findNonIntersectingMajors = (similarMajorBody, allMajorBody) => {
    // Extract all major IDs from the similarMajorBody
    const similarMajorIds = new Set(
      similarMajorBody.flatMap(item => item.majors.map(major => major.id))
    );

    // Filter majors from allMajorBody that are not in similarMajorIds
    const nonIntersectingMajors = allMajorBody.filter(
      major => !similarMajorIds.has(major.id)
    );

    return nonIntersectingMajors;
  };
  const parsData = (similarMajorBody, allMajorBody) => {
    const result = {};
    similarMajorBody.map(v => {
      result[v.code] = v.majors;
    });
    const nonSelectedMajors = findNonIntersectingMajors(
      similarMajorBody,
      allMajorBody
    );
    result['0'] = nonSelectedMajors;
    return result;
  };

  const transformMajorsToMap = allMajorBody => {
    const majorsMap = {};
    allMajorBody.forEach(major => {
      majorsMap[major.id] = {
        name_ar: major.name_ar,
        name_en: major.name_en
      };
    });
    return majorsMap;
  };

  // eslint-disable-next-line consistent-return
  const fetchGroups = async () => {
    try {
      setLoading(true);

      const [similarMajorResponse, allMajorResponse] = await Promise.all([
        getSimilarMajorGroupsPerUniversityId(id),
        getMajors(id)
      ]);
      if (!similarMajorResponse || !allMajorResponse) {
        toast.error(t('somethingWentWring'));
      } else {
        const { status: similarMajorStatus, responseBody: similarMajorBody } =
          similarMajorResponse;
        const { status: allMajorStatus, responseBody: allMajorBody } =
          allMajorResponse;
        if (similarMajorStatus === 401 || allMajorStatus === 401) {
          return signOut({ callbackUrl: '/login' });
        }

        if (similarMajorStatus === 403 || allMajorStatus === 403) {
          toast.error(t('youDoNotHavePermission'));
        } else if (similarMajorStatus === 200 && allMajorStatus === 200) {
          const processedData = parsData(similarMajorBody, allMajorBody);
          setItems(processedData);
          const majorsMap = transformMajorsToMap(allMajorBody);
          setMajorsMap(majorsMap);
        } else {
          toast.error(t('contactAdmin'));
        }
      }
    } catch (error) {
      toast.error(t('somethingWentWring'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGroups();
  }, []);
  return (
    <>
      {loading ? (
        <div className="h-[92vh] flex justify-center items-center">
          <LoadingOverlay w={'160px'} h={'160px'} />
        </div>
      ) : (
        <div className="overflow-x-auto w-[calc(100%-250px)]">
          <button>Submit</button>
          <MultipleContainers
            fixedContainerKey="0"
            items={items}
            setItems={setItems}
            majorsMap={majorsMap}
            strategy={rectSortingStrategy}
          />
        </div>
      )}
    </>
  );
};

export default SimilarMajors;
