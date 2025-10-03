import { useState, useEffect, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { OverlayPanel } from "primereact/overlaypanel";
import { fetchArtworks } from "../api/ArtworkAPIData";
import { FaChevronDown } from "react-icons/fa";

const ITEMS_PER_PAGE = 10;

interface ArtWorkProps {
  id: number;
  title: string;
  artist_display: string;
  place_of_origin: string;
  date_display: string;
  date_start: number;
  date_end: number;
  inscriptions: string;
  department_title: string;
  artwork_type_title: string;
}

const ArtworkDataTable = () => {
  const [artworks, setArtworks] = useState<ArtWorkProps[]>([]);
  const [selectedartworks, setSelectedartworks] = useState<ArtWorkProps[]>([]);
  const [first, setFirst] = useState(0);
  const [totalrecords, setTotalrecords] = useState(0);
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState<number>(0);

  const overlayRef = useRef<OverlayPanel>(null);

  useEffect(() => {
    loadArtworks(1);
  }, []);

  const loadArtworks = async (page: number) => {
    setLoading(true);
    try {
      const response = await fetchArtworks(page, ITEMS_PER_PAGE);
      setArtworks(response.data);
      setTotalrecords(response.pagination.total);
    } catch (error) {
      console.log("Failed to load data : ", error);
    } finally {
      setLoading(false);
    }
  };

  const onPageChange = (e: any) => {
    const newPage = e.page + 1;
    setFirst(e.first);
    loadArtworks(newPage);
  };

  const selectRowsByNumber = async () => {
    if (inputValue <= 0) return;

    const pagesNeeded = Math.ceil(inputValue / ITEMS_PER_PAGE);
    const allSelected: ArtWorkProps[] = [];

    for (let page = 1; page <= pagesNeeded; page++) {
      const response = await fetchArtworks(page, ITEMS_PER_PAGE);
      allSelected.push(...response.data);
    }

    setSelectedartworks(allSelected.slice(0, inputValue));
    overlayRef.current?.hide();
  };

  const headerIcon = (
    <div className="flex justify-end">
        <FaChevronDown
        className="cursor-pointer text-gray-600 hover:text-gray-900"
        onClick={(e: any) => overlayRef.current?.toggle(e)}
        />
    </div>
  );

  return (
    <div className="p-8">

      <OverlayPanel ref={overlayRef} className="p-3 min-w-1/5" style={{margin:'1rem'}}>
        <div className="flex flex-col w-full">
            <div className="flex gap-3">
                <label className="text-gray-700 font-medium">Enter Number</label>
                <input
                type="number"
                min={1}
                value={inputValue}
                onChange={(e) => setInputValue(Number(e.target.value))}
                placeholder="Enter number of rows"
                className="border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                style={{padding:'3px'}}
                />
            </div>
            <div>
                <button
                onClick={selectRowsByNumber}
                className="bg-blue-600 text-white outline-none font-semibold"
                style={{marginLeft:'75%',marginTop:'10px',paddingInline:'1rem',paddingBlock:'.3rem',borderRadius:'5px'}}
                >
                Select
                </button>
            </div>
        </div>
      </OverlayPanel>

      <div className="bg-white rounded-lg shadow-lg">
        <DataTable
          value={artworks}
          selection={selectedartworks}
          onSelectionChange={(e) => setSelectedartworks(e.value)}
          dataKey="id"
          paginator
          rows={ITEMS_PER_PAGE}
          totalRecords={totalrecords}
          lazy
          first={first}
          onPage={onPageChange}
          loading={loading}
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport"
          currentPageReportTemplate="Showing {first} to {last} of {totalRecords} artworks"
          selectionMode="multiple"
          className="p-datatable-gridlines"
        >
          <Column selectionMode="multiple" header={headerIcon} headerStyle={{ width: "3rem" }} />
          <Column field="title" header="Title" style={{ minWidth: "250px" }} />
          <Column field="place_of_origin" header="Place of Origin" style={{ minWidth: "150px" }} />
          <Column field="artist_display" header="Artist Display" style={{ minWidth: "250px" }} />
          <Column field="inscriptions" header="Inscriptions" style={{ minWidth: "200px" }} />
          <Column field="date_start" header="Date Start" style={{ minWidth: "120px" }} />
          <Column field="date_end" header="Date End" style={{ minWidth: "120px" }} />
        </DataTable>
      </div>

      {selectedartworks.length > 0 && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">
            Selected Artworks ({selectedartworks.length})
          </h3>
          <DataTable
            value={selectedartworks}
            tableStyle={{ minWidth: "50rem" }}
            className="p-datatable-gridlines"
            dataKey="id"
          >
            <Column field="title" header="Title" style={{ minWidth: "250px" }} />
            <Column field="place_of_origin" header="Place of Origin" style={{ minWidth: "150px" }} />
            <Column field="artist_display" header="Artist Display" style={{ minWidth: "250px" }} />
            <Column field="inscriptions" header="Inscriptions" style={{ minWidth: "200px" }} />
            <Column field="date_start" header="Date Start" style={{ minWidth: "120px" }} />
            <Column field="date_end" header="Date End" style={{ minWidth: "120px" }} />
          </DataTable>
        </div>
      )}
    </div>
  );
};

export default ArtworkDataTable;
