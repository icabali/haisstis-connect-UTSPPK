package com.haisstis.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PengajuanRequest {

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UserRef {
        @JsonProperty("user_id")
        private Integer userId;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ProgramRef {
        @JsonProperty("program_id")
        private Integer programId;
    }

    private UserRef user;
    private ProgramRef programBantuan;
    private String keterangan;
}
