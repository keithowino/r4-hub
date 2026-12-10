import { userRepository } from "../../../../modules/identity/repositories/index.js";
import { HTTP_STATUS } from "../../constants/index.js";
import { AppError, ErrorCodes } from "../error/index.js";

const validateRequest = ({ body, params, query, headers }, req) => {
    /**
     * console.log("[Validation] Incoming body", req.body);
     * const parsedBody = body ? body.parse(req.body) : req.body;
     * console.log("[Validation] Parsed body", parsedBody);
     * body: parsedBody,
     */
    return {
        body: body ? body.parse(req.body) : req.body,
        params: params ? params.parse(req.params) : req.params,
        query: query ? query.parse(req.query) : req.query,
        headers: headers ? headers.parse(req.headers) : req.headers,
    };
};

/**
 * Retrieves an account and translates a missing account
 * into the platform's standard not-found error.
 */
export const findAccount = async (userId) => {
    const user = await userRepository.findById(userId);

    if (!user) {
        throw new AppError(
            "Account not found.",
            HTTP_STATUS.NOT_FOUND,
            ErrorCodes.NOT_FOUND,
        );
    }

    return user;
};

export default validateRequest;
