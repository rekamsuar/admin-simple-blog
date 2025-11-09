<script setup>
import TableCard from "@/components/cards/TableCard.vue";
import ModalBasic from "@/components/modal/ModalBasic.vue";
import Layout from "@/layouts/Layout.vue";
import apiClient from "@/service/ApiClientService";
import { onMounted, reactive } from "vue";
import { useRoute, useRouter } from "vue-router";
import Swal from "sweetalert2";
import "vue-color-kit/dist/vue-color-kit.css";
import DetailProduct from "./DetailProduct.vue";
import { formatPriceToIDR } from "@/utils/convertIdr";

const router = useRouter();
const route = useRoute();
const state = reactive({
    data: {},
    dataID: route.params.id,
    dataDetail: [],
    dataProduct: {},
    modalUpdate: false,
    checked: false,
});
const fetchData = async () => {
    await apiClient.get(`/orders/${state.dataID}`).then((res) => {
        state.dataDetail = res.data;
    });
};
function showModal() {
    state.showcolorpicker = false;
    state.modalUpdate = !state.modalUpdate;
    state.checked = false;
    state.formData = {
        customer: { ...state.dataDetail.customer },
        address: { ...state.dataDetail.address },
        products: [{ ...state.dataDetail.products[0] }],
        delivery: { ...state.dataDetail.delivery },
        sales: { ...state.dataDetail.sales },
        gifts: [{}],
        sumProductPrice: state.dataDetail.sumProductPrice,
        sumProductDiscount: state.dataDetail.sumProductDiscount,
        deliveryCostTotal: state.dataDetail.deliveryCostTotal,
        paymentTotal: state.dataDetail.paymentTotal,
        paymentMethod: state.dataDetail.paymentMethod,
        financeValidation: state.dataDetail.financeValidation,
        status: state.dataDetail.status,
        bankName: state.dataDetail.bankName,
        tfNote: state.dataDetail.tfNote,
    };
}

async function updateData() {
    await apiClient
        .patch(`/orders/${state.dataID}`, state.formData)
        .then(() => {
            Swal.fire(
                "success",
                "The data has been updated successfully.",
                "success"
            );
            state.modalUpdate = false;
            state.formData = {};
            fetchData();
        })
        .catch((err) => {
            Swal.fire("Error", err.response.data.message, "error");
        });
}

async function deleteData() {
    Swal.fire({
        title: "Are you sure?",
        text: "You want to archive/delete this data!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d3",
        confirmButtonText: "Yes, delete it!",
    }).then((result) => {
        if (result.isConfirmed) {
            apiClient.delete(`/orders/${state.dataID}`).then(() => {
                Swal.fire(
                    "success",
                    "The data has been deleted successfully!",
                    "success"
                );
                router.push({ name: "dashboard" });
            });
        }
    });
}

onMounted(() => {
    fetchData();
});
</script>
<template>
    <Layout>
        <div class="profile-foreground position-relative mx-n4 mt-n4">
            <div class="profile-wid-bg">
                <img src="/src/assets/images/login_bg_result.webp" class="profile-wid-img" />
            </div>
        </div>
        <div class="pt-4 mb-4 mb-lg-3 pb-lg-4">
            <div class="row g-4">
                <div class="col">
                    <div class="p-2">
                        <h3 class="text-white text-uppercase mb-1">{{ state.dataDetail.customer?.name }}</h3>
                        <p class="text-white text-opacity-75">
                            <i class="ri-whatsapp-line me-1 text-success align-bottom"></i>{{
                                state.dataDetail.customer?.whatsapp }} || {{ state.dataDetail.customer?.type }}
                        </p>
                        <p class="text-white text-opacity-75">
                            <i class="ri-user-line text-success align-bottom"></i>
                            CS {{ state.dataDetail.sales?.cs }}
                            <i class="ri-advertisement-line ms-2 text-success align-bottom"></i>
                            {{ state.dataDetail.sales?.adv }}
                            <i class="ri-open-source-line ms-2 text-success align-bottom"></i>
                            {{ state.dataDetail.sales?.channel }}
                        </p>
                    </div>
                </div>
            </div>
        </div>

        <TableCard classFooter="card-footer pt-2 pb-2 bg-light">
            <template #header>
                <h5 class="flex-grow-1 mb-0 text-muted text-uppercase">
                    <i class="las las la-braille"></i> Detail
                </h5>
                <div class="flex-shrink-0">
                    <button type="button" class="btn btn-sm btn-success me-2" @click="showModal">
                        <i class="las la-pen me-1"></i>
                        <span class="hide-xs">Update</span>
                    </button>
                    <button type="button" class="btn btn-sm btn-danger" @click="deleteData">
                        <i class="las la-trash me-1"></i>
                        <span class="hide-xs">Delete</span>
                    </button>
                </div>
            </template>
            <template #default>
                <div class="row">
                    <div class="col-md-6" v-if="state.dataDetail.address?.subdistrict">
                        <span class="text-muted text-uppercase fs-11">Kecamatan</span>
                        <div class="fs-11 border-bottom pb-2 mb-3 text-uppercase">
                            <i class="las la-braille me-1 text-success"></i>
                            {{ state.dataDetail.address.subdistrict }}
                        </div>
                    </div>

                    <div class="col-md-6" v-if="state.dataDetail.address?.regency">
                        <span class="text-muted text-uppercase fs-11">Kab/Kota</span>
                        <div class="fs-11 border-bottom pb-2 mb-3 text-uppercase">
                            <i class="las la-braille me-1 text-success"></i>
                            {{ state.dataDetail.address.regency }}
                        </div>
                    </div>

                    <div class="col-md-6" v-if="state.dataDetail.address?.province">
                        <span class="text-muted text-uppercase fs-11">Provinsi</span>
                        <div class="fs-11 border-bottom pb-2 mb-3 text-uppercase">
                            <i class="las la-braille me-1 text-success"></i>
                            {{ state.dataDetail.address.province }}
                        </div>
                    </div>
                    <div class="col-md-6" v-if="state.dataDetail.address?.postalCode">
                        <span class="text-muted text-uppercase fs-11">Kode Pos</span>
                        <div class="fs-11 border-bottom pb-2 mb-3 text-uppercase">
                            <i class="las la-braille me-1 text-success"></i>
                            {{ state.dataDetail.address.postalCode }}
                        </div>
                    </div>

                    <div class="col-md-6" v-if="state.dataDetail.paymentMethod">
                        <span class="text-muted text-uppercase fs-11">Metode Pembayaran</span>
                        <div class="fs-11 border-bottom pb-2 mb-3 text-uppercase">
                            <i class="las la-braille me-1 text-success"></i>
                            <span class="badge text-uppercase"
                                :class="state.dataDetail.paymentMethod?.toUpperCase() === 'COD' ? 'badge-gradient-warning' : 'badge-gradient-info'">
                                {{ state.dataDetail.paymentMethod }}
                            </span>
                        </div>
                    </div>
                    <div class="col-md-6" v-if="state.dataDetail.bankName">
                        <span class="text-muted text-uppercase fs-11">Bank</span>
                        <div class="fs-11 border-bottom pb-2 mb-3 text-uppercase">
                            <i class="las la-braille me-1 text-success"></i>
                            <span class="badge badge-gradient-primary">{{ state.dataDetail.bankName }}</span>
                            <!-- <span class="badge badge-gradient-primary">Primary</span> -->

                        </div>
                    </div>

                    <div class="col-md-6" v-if="state.dataDetail.delivery?.expedition">
                        <span class="text-muted text-uppercase fs-11">Ekspedisi</span>
                        <div class="fs-11 border-bottom pb-2 mb-3 text-uppercase">
                            <i class="las la-braille me-1 text-success"></i>
                            {{ state.dataDetail.delivery.expedition }}
                        </div>
                    </div>

                    <div class="col-md-6 " v-if="state.dataDetail.status">
                        <span class="text-muted text-uppercase fs-11">Status</span>
                        <div class="fs-11 border-bottom pb-2 mb-3 text-uppercase">
                            <i class="las la-braille me-1 text-success"></i>
                            <span class="badge bg-warning-subtle text-warning">{{ state.dataDetail.status }}</span>
                        </div>
                    </div>

                    <div class="col-md-6" v-if="state.dataDetail.sumProductPrice">
                        <span class="text-muted text-uppercase fs-11">Total Biaya Produk</span>
                        <div class="fs-11 border-bottom pb-2 mb-3 text-uppercase">
                            <i class="las la-braille me-1 text-success"></i>
                            {{ formatPriceToIDR(state.dataDetail.sumProductPrice) }}
                        </div>
                    </div>
                    <div class="col-md-6" v-if="state.dataDetail.sumProductDiscount">
                        <span class="text-muted text-uppercase fs-11">Total Diskon Produk</span>
                        <div class="fs-11 border-bottom pb-2 mb-3 text-uppercase">
                            <i class="las la-braille me-1 text-success"></i>
                            {{ formatPriceToIDR(state.dataDetail.sumProductDiscount) }}
                        </div>
                    </div>
                    <div class="col-md-6 " v-if="state.dataDetail.deliveryCostTotal">
                        <span class="text-muted text-uppercase fs-11">Total Biaya Pengiriman</span>
                        <div class="fs-11 border-bottom pb-2 mb-3 text-uppercase">
                            <i class="las la-braille me-1 text-success"></i>
                            {{ formatPriceToIDR(state.dataDetail.deliveryCostTotal) }}
                        </div>
                    </div>
                    <div class="col-md-6" v-if="state.dataDetail.paymentTotal">
                        <span class="text-muted text-uppercase fs-11">Total Pembayaran</span>
                        <div class="fs-11 border-bottom pb-2 mb-3 text-uppercase">
                            <i class="las la-braille me-1 text-success"></i>
                            {{ formatPriceToIDR(state.dataDetail.paymentTotal) }}
                        </div>
                    </div>
                    <div class="col-md-12" v-if="state.dataDetail.tfNote">
                        <span class="text-muted text-uppercase fs-11">Catatan Transfer</span>
                        <div class="fs-11 border-bottom pb-2 mb-3 text-uppercase">
                            <textarea class="text-uppercase fs-11 w-100 h-auto border rounded p-2" rows="4"
                                disabled>{{ state.dataDetail.tfNote }}</textarea>
                        </div>
                    </div>
                    <div class="col-md-12" v-if="state.dataDetail.delivery?.notes">
                        <span class="text-muted text-uppercase fs-11">Catatan Kurir</span>
                        <div class="fs-11 border-bottom pb-2 mb-3 text-uppercase">
                            <textarea class="text-uppercase fs-11 w-100 h-auto border rounded p-2" rows="4"
                                disabled>{{ state.dataDetail.delivery.notes }}</textarea>
                        </div>
                    </div>
                    <div class="col-md-12" v-if="state.dataDetail.address?.details">
                        <span class="text-muted text-uppercase fs-11">Alamat</span>
                        <div class="fs-11 border-bottom pb-2 mb-3 text-uppercase">
                            <textarea class="text-uppercase fs-11 w-100 h-100 border rounded p-2" disabled
                                rows="4">{{ state.dataDetail.address.details }}</textarea>
                        </div>
                    </div>
                </div>
            </template>
            <template #customFooter>
                <div class="card-footer d-flex bg-light pt-2 pb-2">
                    <nav aria-label="breadcrumb mb-0" class="flex-grow-1">
                        <ol class="breadcrumb text-uppercase mb-0">
                            <li class="breadcrumb-item">
                                <i class="las la-arrow-left me-1 text-muted"></i>
                                <router-link :to="{ name: 'dashboard' }" class="text-info">
                                    <strong>Dashboard</strong>
                                </router-link>
                            </li>
                        </ol>
                    </nav>

                </div>
            </template>
        </TableCard>
        <DetailProduct />
    </Layout>
    <ModalBasic title="" titleClass="text-uppercase text-primary" :modelValue="state.modalUpdate" noClose size="xl"
        @toggle="state.modalUpdate = $event">
        <template #modalBody>
            <form id="updateProduct" class="row g-3" @submit.prevent="updateData">
                <div class="border-bottom mb-1 text-uppercase">
                    <label class="form-label text-info">Customer Data</label>
                </div>
                <div class="col-md-3 border-bottom pb-3">
                    <label class="form-label text-info">Customer Name</label>
                    <input class="form-control bg-light" type="text" required v-model="state.formData.customer.name" />
                </div>
                <div class="col-md-3 border-bottom pb-3">
                    <label class="form-label text-info">Whatsapp number</label>
                    <input class="form-control bg-light" type="text" required
                        v-model="state.formData.customer.whatsapp" />
                </div>

                <div class="col-md-3 border-bottom pb-3">
                    <label class="form-label text-info">CS Name</label>
                    <input class="form-control bg-light" type="text" required v-model="state.formData.sales.cs" />
                </div>
                <div class="col-md-3 border-bottom pb-3">
                    <label class="form-label text-info">ADV Name</label>
                    <input class="form-control bg-light" type="text" required v-model="state.formData.sales.adv" />
                </div>
                <div class="col-md-3 border-bottom pb-3">
                    <label class="form-label text-info">Channel</label>
                    <input class="form-control bg-light" type="text" required v-model="state.formData.sales.channel" />
                </div>
                <div class="col-md-12 border-bottom pb-3 mb-3">
                    <label class="form-label text-info">Address</label>
                    <textarea class="form-control bg-light h-auto" required rows="3"
                        v-model="state.formData.address.details"></textarea>
                </div>
                <div class="col-md-12 border-bottom pb-3">
                    <label class="form-label text-info">Catatan Kurir</label>
                    <textarea class="form-control bg-light h-auto" required rows="3"
                        v-model="state.formData.delivery.notes"></textarea>
                </div>
            </form>
        </template>
        <template #modalFooter>
            <button type="button" class="btn btn-light btn-sm" @click="state.modalUpdate = !state.modalUpdate">
                Cancel
            </button>
            <button class="btn btn-info btn-sm" form="updateProduct" type="submit"
                :class="!state.checked ? 'disabled' : ''">
                <i class="ri-check-line align-middle me-1"></i>
                Save
            </button>
            <label style="padding-left: 11px">
                <input type="checkbox" form="updateProduct" name="confirm" v-model="state.checked" required />
                <span class="lbl"> Confirm.</span>
            </label>
        </template>
    </ModalBasic>
</template>
