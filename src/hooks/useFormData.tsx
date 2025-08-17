import useFetch from './useFetch';
type TFormDataProps = {
  countryId?:number,
  categoryId?: number,
  portfolioId?: number,
  specializationsIds? : string
}

export const useFormData = ({countryId, categoryId, specializationsIds, portfolioId }:TFormDataProps) => {
  // fetch employee type  
  const { data: empType, isLoading: isLoadingEmpType } = useFetch({
    endpoint: 'employment_type',
    keys: ['employment_type'],
  });
  // fetch categories
  const { data: categoryType, isLoading: isLoadingCategory } = useFetch({
    endpoint: 'categories',
    keys: ['categories'],
  });
  // fetch specializations
  const { data: specializationsType, isLoading: isLoadingSpecializations } = useFetch({
    endpoint: `specializations?category_id=${categoryId}`,
    keys: ['specializations', categoryId || 'none'],
    enabled: !!categoryId,
  });
 // fetch skills
 const { data: skillsType, isLoading: isLoadingSkills } = useFetch({
    endpoint: specializationsIds ? `skills?${specializationsIds}&per_page=1000` : 'skills',
    keys: ['skills', specializationsIds || 'none'],
    enabled: !!specializationsIds,
  });
//   fetch country
 const { data: countryType, isLoading: isLoadingCountry } = useFetch({
    endpoint: 'countries',
    keys: ['countries'],
    
  });
//   fetch city
 const { data: cityType, isLoading: isLoadingCity } = useFetch({
    endpoint: `cities?country_id=${countryId}`,
    keys: ['cities', countryId || 'none'],
    enabled: !!countryId,
  });
//fetch portfolio
  const { data: portfolioType , isLoading: isLoadingpPortfolio, isFetching:isFerchingPortfolio } = useFetch({
    endpoint:  `users/projects`,
    keys: ['portfolios'],
    enabled: !!portfolioId,
  });
//  fetch Ranges 
 const { data: rangesType , isLoading: isLoadingRangse, isFetching: isFetchingRanges } = useFetch({
  endpoint:  `Ranges`,
  keys: ['Ranges'],
});




  


  return {
    empType,
    isLoadingEmpType,
    categoryType,
    isLoadingCategory,
    specializationsType,
    isLoadingSpecializations,
    skillsType,
    isLoadingSkills,
    countryType,
    isLoadingCountry,
    cityType,
    isLoadingCity,
    portfolioType,
    isLoadingpPortfolio,
    isFerchingPortfolio,
    rangesType,
    isLoadingRangse,
    isFetchingRanges
  };
};
