<script setup>
import { ref, defineProps, defineEmits, watch } from "vue";
import { useField } from "vee-validate";
import vueFilePond from "vue-filepond";
import FilePondPluginImagePreview from "filepond-plugin-image-preview";

// Import CSS FilePond
import "filepond/dist/filepond.min.css";
import "filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css";

const FilePond = vueFilePond(FilePondPluginImagePreview);

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    default: "",
  },
  imageSize: {
    type: String,
    default: "500x500px",
  },
  imageFormat: {
    type: String,
    default: ".webp",
  },
});

const emit = defineEmits(["image-upload"]);

const { value: imageValue, errorMessage } = useField(props.name);
const files = ref([]);

const serverConfig = {
  load: (source, load, error, progress, abort, headers) => {
    fetch(source)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.blob();
      })
      .then((blob) => {
        load(blob);
      })
      .catch((err) => {
        error("Could not load image");
      });

    return {
      abort: () => {
        abort();
      },
    };
  },
};

watch(
  () => props.imageUrl,
  (newUrl) => {
    if (newUrl) {
      files.value = [
        {
          source: newUrl,
          options: {
            type: "local",
          },
        },
      ];
    } else {
      files.value = [];
    }
  },
  { immediate: true }
);

const handleProcessFile = (error, file) => {
  console.log(file);
  if (!error) {
    const uploadedFile = file.file;
    imageValue.value = uploadedFile;
    emit("image-upload", uploadedFile);
  }
};

const handleRemoveFile = () => {
  imageValue.value = null;
  emit("image-upload", null);
};
</script>

<template>
  <div class="mb-3">
    <label class="form-label">Image</label>
    <FilePond
      name="file"
      label-idle='Drag & Drop gambar atau <span class="filepond--label-action">Browse</span>'
      :allow-multiple="false"
      accepted-file-types="image/*"
      :files="files"
      :server="serverConfig"
      :class="{ 'is-invalid': errorMessage }"
      @addfile="handleProcessFile"
      @removefile="handleRemoveFile"
    />
    <div v-if="errorMessage" class="invalid-feedback d-block">
      {{ errorMessage }}
    </div>
  </div>
</template>

<style scoped>
.filepond--root {
  width: 100%;
  border-radius: 0.5rem;
}
</style>
