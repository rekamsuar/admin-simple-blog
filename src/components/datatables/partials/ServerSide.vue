<script setup>
import apiClient from "@/service/ApiClientService";
import TableHead from "./TableHead.vue";
import { reactive, ref, watch } from "vue";
import TableHeader from "./TableHeader.vue";
import thousandSeparator from "@/utils/thousandSeparator";

const props = defineProps({
  withSearch: {
    type: Boolean,
    default: false,
  },
  fsTable: {
    type: String,
  },
  filters: {
    perpage: {
      type: Number,
      default: 10,
    },
    page: {
      type: Number,
      default: 1,
    },
    search: {
      type: String,
      default: null,
    },
    order_by: {
      type: String,
      default: "id",
    },
    sort: {
      type: String,
      default: "asc",
    },
  },
  fetchRoute: {
    type: String,
    default: null,
  },
  columns: {
    type: Array,
    default: () => [],
  },
});
const spinner = ref(false);
const uri = ref(props.fetchRoute);
const tableData = ref([]);
const pagination = reactive({
  currentPage: 1,
  perpage: 10,
  from: 0,
  to: 0,
  total: 0,
  navLinks: {},
  links: [],
});
function sortBy(column) {
  if (props.filters.order_by != column.name) {
    props.filters.order_by = column.name;
    props.filters.sort = "asc";
  } else {
    if (props.filters.sort == "asc") {
      props.filters.sort = "desc";
    } else {
      props.filters.sort = "asc";
    }
  }
}
function removePath(path, link) {
  if (link) {
    return link.replace(path, "");
  }
  return link;
}
function transform(response) {
  if (response.meta) {
    const meta = response.meta;
    const baseString = meta.path + "?page=";
    const links = meta.links.map((lnk) => ({
      ...lnk,
      url: removePath(baseString, lnk.url),
    }));
    pagination.currentPage = meta.current_page;
    pagination.perpage = meta.per_page;
    pagination.from = meta.from;
    pagination.to = meta.to;
    pagination.total = meta.total;
    pagination.navLinks = response.links;
    pagination.links = links;
    tableData.value = response.data;
  } else {
    const baseString = response.path + "?page=";
    const links = response.links.map((lnk) => ({
      ...lnk,
      url: removePath(baseString, lnk.url),
    }));
    pagination.currentPage = response.current_page;
    pagination.perpage = response.per_page;
    pagination.from = response.from;
    pagination.to = response.to;
    pagination.total = response.total;
    pagination.navLinks = response.links;
    pagination.links = links;
    tableData.value = response.data;
  }
}
async function fetch(queryString = null) {
  spinner.value = true;
  try {
    let fetchUri = uri.value;
    if (queryString) {
      fetchUri = uri.value.includes("?")
        ? `${uri.value}&${queryString}`
        : `${uri.value}?${queryString}`;
    }
    const response = await apiClient.get(fetchUri);
    transform(response);
    return response;
  } catch (exception) {
    console.info("exception caught", exception);
  } finally {
    spinner.value = false;
  }
}
function fetchFilters() {
  const cleanedFilters = Object.fromEntries(
    Object.entries(props.filters).filter(([_, value]) => value !== null && value !== '')
  );
  const queryString = new URLSearchParams(cleanedFilters).toString();
  fetch(queryString);
}
watch(
  () => props.filters,
  (newFilters, oldFilters) => {
    if(oldFilters.search != newFilters.search){
      props.filters.page = 1;
    }
    fetchFilters()
  },
  { deep: true }
);
defineExpose({
  fetch,
});

</script>
<template>
  <div class="dataTables_wrapper dt-bootstrap5 no-footer">
    <div class="row fs-11 text-muted" v-if="props.withSearch">
      <TableHeader :perpage="filters.perpage" :search="filters.search" @select="(e) => {filters.perpage = e; filters.page = 1}"
        @search="(e) => {filters.search = e; filters.page = 1}" />
    </div>
    <div class="row">
      <div style="overflow-x: auto; overflow-y: hidden">
        <table id="datatable"
          :class="'table table-bordered table-hover align-middle text-nowrap dt-responsive dataTable no-footer fs-11 text-uppercase'"
          style="width: 100%">
          <TableHead :columns="columns" :orderBy="props.filters?.order_by ?? 'id'" :sort="props.filters?.sort ?? 'asc'"
            @reorder="(e) => sortBy(e)" />
          <tbody>
            <slot name="tableBody" :rows="tableData">
              <tr v-for="row in tableData" :key="row.id">
                <td v-for="column in columns" :key="column.name" align="center">
                  <div :class="column.class">
                    {{ row[column.name] }}
                  </div>
                </td>
              </tr>
              <tr v-if="!tableData.length">
                <td :colspan="columns.length" class="dataTables_empty" valign="top">
                  <div v-if="spinner" class="d-flex text-info justify-content-center align-items-center">
                    <div class="spinner-border" role="status">
                      <span class="sr-only">Loading...</span>
                    </div>
                    <span class="mx-3">Loading ...</span>
                  </div>
                  <span v-else class="text-uppercase text-info" style="font-size: 11px">No matching records found</span>
                </td>
              </tr>
            </slot>
          </tbody>
        </table>
      </div>
    </div>
    <div class="row">
      <div class="col-sm-12 col-md-5 text-muted text-uppercase fs-11">
        <div class="dataTables_info">
          Showing {{ thousandSeparator(pagination.from) }} to
          {{ thousandSeparator(pagination.to) }} of
          {{ thousandSeparator(pagination.total) }} entries
        </div>
      </div>
      <div class="col-sm-12 col-md-7">
        <div class="dataTables_paginate paging_simple_numbers" id="datatable_paginate">
          <ul class="pagination">
            <li v-for="(link, index) in pagination.links" :key="index" class="paginate_button page-item"
              :class="{ active: link.active }">
              <button v-if="link.label.includes('Previous')" :href="link.url" type="button" aria-controls="datatable"
                data-dt-idx="1" tabindex="0" class="page-link" :class="{ disabled: !link.url }" v-html="'<'"
                @click="() => (props.filters.page = link.url)" />
              <button v-else-if="link.label.includes('Next')" :href="link.url" type="button" aria-controls="datatable"
                data-dt-idx="1" tabindex="0" class="page-link" :class="{ disabled: !link.url }" v-html="'>'"
                @click="() => (props.filters.page = link.url)" />
              <button v-else :href="link.url" v-html="link.label" type="button" aria-controls="datatable"
                data-dt-idx="1" tabindex="0" class="page-link" :class="{ disabled: !link.url }"
                @click="() => (props.filters.page = link.url)" />
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
