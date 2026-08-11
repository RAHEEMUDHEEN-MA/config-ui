// const searchWithFiltr = [
//     {
//     id: '1',
//     value: 'jobId',
//     name: 'Job Id'
//     },
//     {
//     id: '2',
//     value: 'partyName',
//     name: 'Name'
//     }
//     ];
    
//     const searchWithFiltr1 = [
//     {
//     id: '1',
//     value: 'createdOn DESC',
//     name: 'Sort by: Newest'
//     },
//     {
//     id: '2',
//     value: 'createdOn ASC',
//     name: 'Sort by: Oldest'
//     }
//     ];
    
//     const JobListing = () => {
//     const theme = useTheme();
//     const dispatch = useDispatch();
//     const [id, setid] = useState('');
//     const navigate = useNavigate();
//     const [pageFilters, setPageFilters] = useState({ limit: 10, deleted: 'false' });
//     const [sort, setSort] = useState(searchWithFiltr1[0].value);
//     const [searchValue, setSearchValue] = useState('');
//     const [open, setOpen] = useState(false);
//     const [anchorEl, setAnchorEl] = React.useState(null);
//     const [page, setPage] = useState(1);
//     const JobsData = useSelector((state) => state.sea.jobs);
//     const jobsTasks = useSelector((state) => state.sea.jobs?.jobsTasks);
//     const style = styles(theme);
//     const [searchFilter, setSearchFilter] = useState(searchWithFiltr[0].value);
//     const [checkedCount, setCheckedCount] = useState(0);
//     // eslint-disable-next-line no-unused-vars
//     const [checkedItems, setCheckedItems] = React.useState({});
//     const [selectedFilters, setSelectedFilters] = React.useState([]);
    
//     const options = ['New', 'In Progress', 'Submitted', 'Approved', 'Rejected', 'Expired', 'Verified'];
//     console.log('sort', sort);
//     useEffect(() => {
//     dispatch(getJobTotal({}));
//     dispatch(getJobList({ limit: 10, skip: 0, order: ['createdOn ASC'] }));
//     }, []);
    
//     useEffect(() => {}, [jobsTasks?.jobsTasks]);
    
//     const handleParamsChange = (event) => {
//     setSearchFilter(event.target.value);
//     };
    
//     const handleClickOpen = (value) => {
//     dispatch(getJobTaskById(value.jobId));
//     setid(value.jobId);
//     setOpen(true);
//     };
    
//     const handleClick = (event) => {
//     setAnchorEl(event.currentTarget);
//     };
    
//     const handleClose = () => {
//     setAnchorEl(null);
//     };
    
//     const statusMapping = {
//     New: 'new',
//     'In Progress': 'in progress',
//     Submitted: 'submitted',
//     Approved: 'approved',
//     Rejected: 'rejected',
//     Expired: 'expired',
//     Verified: 'verified'
//     };
    
//     // filter
    
//     const openpop = Boolean(anchorEl);
    
//     // const [selectedOptions, setSelectedOptions] = useState([]);
    
//     const handleToggleCheck = (value) => {
//     console.log('handleToggleCheck--------', value);
    
//     const isChecked = checkedItems[value];
//     console.log('isChecked----------', isChecked);
//     const updatedCheckedItems = { ...checkedItems, [value]: !isChecked };
//     console.log('updatedCheckedItems----------', updatedCheckedItems);
//     const updatedSelectedFilters = Object.keys(updatedCheckedItems)
//     .filter((item) => updatedCheckedItems[item])
//     .map((item) => statusMapping[item]);
    
//     console.log('updatedSelectedFilters------------', updatedSelectedFilters);
    
//     setSelectedFilters(updatedSelectedFilters);
//     setCheckedItems(updatedCheckedItems);
    
//     const whereString = { status: { inq: updatedSelectedFilters } };
//     console.log('whereString----------', whereString);
//     dispatch(getJobList({ limit: 10, skip: 0, order: [sort], where: whereString }));
//     dispatch(getJobTotal(whereString));
    
//     const count = Object.keys(updatedCheckedItems).filter((item) => updatedCheckedItems[item]).length;
//     setCheckedCount(count);
//     console.log('count--------', count);
    
//     if (count === 0) {
//     dispatch(getJobList({ limit: 10, skip: 0, order: [sort] }));
//     dispatch(getJobTotal({}));
//     }
//     };
    
//     // pagination
    
//     const handlePageChange = (event, value) => {
//     const whereString = { [searchFilter]: { like: searchValue, options: 'i', status: { inq: selectedFilters } } };
//     setPage(value);
//     let pageFilter = {
//     ...pageFilters
//     };
//     setPageFilters(pageFilter);
    
//     dispatch(
//     getJobList({
//     where: whereString,
//     skip: (value - 1) * pageFilter.limit,
//     limit: pageFilter.limit
//     })
//     );
//     console.log('whereStringwhereString', whereString);
//     dispatch(getJobTotal(whereString));
//     };
    
//     // sort
    
//     const handleSortChange = (event, value) => {
//     setPage(1);
//     const actualSortValue = value.props.value || event.target.value;
//     console.log('actualSortValue', actualSortValue);
//     setSort(actualSortValue);
    
//     const whereString = {
//     [searchFilter]: { like: searchValue, options: 'i' },
//     ...(selectedFilters.length > 0 ? { status: { inq: selectedFilters } } : {})
//     };
//     // const whereString = {
//     //   [searchFilter]: { like: event.target.value, options: 'i' },
//     //   ...(selectedFilters.length > 0 ? { status: { inq: selectedFilters } } : {})
//     // };
//     dispatch(getJobList({ order: [actualSortValue], where: whereString }));
//     dispatch(getJobTotal(whereString));
//     };
    
//     // search
    
//     const handleSearchHandler = (event) => {
//     setPage(1);
//     setSearchValue(event.target.value);
    
//     const whereString = {
//     [searchFilter]: { like: event.target.value, options: 'i' },
//     ...(selectedFilters.length > 0 ? { status: { inq: selectedFilters } } : {})
//     };
    
//     dispatch(
//     getJobList({
//     limit: 10,
//     skip: 0,
//     where: whereString,
//     order: [sort]
//     })
//     );
    
//     dispatch(getJobTotal(whereString));
//     };