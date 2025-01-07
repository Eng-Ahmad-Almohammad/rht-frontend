'use client';
import { MultipleContainers } from '@/app/_components/similar-majors/containers/MultipleContainers';
import {
  getSimilarMajorGroups,
  getMajors,
  createOrUpdateMajors
} from '@/lib/actions';
import { rectSortingStrategy } from '@dnd-kit/sortable';
import { signOut } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import LoadingOverlay from '@/app/_components/loading-overlay';
import Button from '@/app/_components/button';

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
    const flatSimilarMajorBody = similarMajorBody.flatMap(item =>
      item.majors.map(major => major)
    );

    const mergedAllMajorBody = allMajorBody.concat(flatSimilarMajorBody);
    result['0'] = nonSelectedMajors;
    return { result, mergedAllMajorBody };
  };

  const transformMajorsToMap = allMajorBody => {
    const majorsMap = {};
    allMajorBody.forEach(major => {
      majorsMap[major.id] = {
        name_ar: major.name_ar,
        name_en: major.name_en,
        university_name_ar: major.university.name_ar,
        university_name_en: major.university.name_en
      };
    });
    return majorsMap;
  };

  // eslint-disable-next-line consistent-return
  const fetchGroups = async () => {
    try {
      setLoading(true);

      const [similarMajorResponse, allMajorResponse] = await Promise.all([
        getSimilarMajorGroups(),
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
          const { result, mergedAllMajorBody } = parsData(
            similarMajorBody,
            allMajorBody
          );
          setItems(result);
          const majorsMap = transformMajorsToMap(mergedAllMajorBody);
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

  const prepareData = () => {
    return {
      university: id,
      groups: Object.entries(items)
        .filter(([code]) => code !== '0')
        .map(([code, majors]) => ({
          code,
          majors: majors.map(major => major.id)
        }))
    };
  };
  function hasEmptyGroupsExceptZero(data) {
    let valid = true;
    Object.keys(data).map(key => {
      if (key !== '0') {
        if (data[key].length === 0) {
          valid = false;
          return;
        }
      }
    });
    return valid;
  }
  // eslint-disable-next-line consistent-return
  const handleSubmit = async () => {
    setLoading(true);
    const valid = hasEmptyGroupsExceptZero(items);
    if (!valid) {
      toast.error(t('groupIsEmpty'));
      setLoading(false);
      return;
    }
    const data = prepareData();
    const response = await createOrUpdateMajors(JSON.stringify(data));
    if (response === null) {
      toast.error(t('somethingWentWring'));
    } else {
      const { status } = response;
      if (status === 401) {
        // eslint-disable-next-line consistent-return
        return signOut({ callbackUrl: '/login' });
      }
      if (status === 204) {
        toast.success(t('groupsUpdated'));
      } else if (status === 403) {
        toast.error(t('youDoNotHavePermission'));
      } else {
        toast.error(t('contactAdmin'));
      }
    }
    setLoading(false);
  };
  return (
    <>
      {loading ? (
        <div className="h-[92vh] flex justify-center items-center">
          <LoadingOverlay w={'160px'} h={'160px'} />
        </div>
      ) : (
        <>
          <div className="absolute right-[40px] z-10">
            <Button btnType="button" onClick={handleSubmit}>
              {t('save')}
            </Button>
          </div>
          <div className="overflow-x-auto w-[calc(100%-250px)] relative">
            <div className="mt-12">
              <MultipleContainers
                fixedContainerKey="0"
                items={items}
                setItems={setItems}
                majorsMap={majorsMap}
                strategy={rectSortingStrategy}
                containerStyle={{ width: '400px' }}
              />
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default SimilarMajors;
