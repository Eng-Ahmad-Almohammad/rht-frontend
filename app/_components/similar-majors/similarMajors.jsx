'use client';
import { MultipleContainers } from '@/app/_components/similar-majors/containers/MultipleContainers';
import { rectSortingStrategy } from '@dnd-kit/sortable';

const SimilarMajors = () => {
  return (
    <div className="overflow-x-auto">
      <MultipleContainers itemCount={5} strategy={rectSortingStrategy} />
    </div>
  );
};

export default SimilarMajors;
